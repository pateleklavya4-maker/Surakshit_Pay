
from DATABASE.db import get_db_connection

from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Basic route to check if the backend is running

@app.route("/")
def home():
    return jsonify({
        "project": "SurakshitPay",
        "message": "Digital Payment Security Platform",
        "status": "Backend is running successfully"
    })

# Health check endpoint to verify the backend service is operational

@app.route("/health")
def health():
    return jsonify({
        "status": "healthy"
    })

#API endpoint to analyze and save transaction details

@app.route("/api/analyze-transaction", methods=["POST"])
def analyze_transaction():

    data = request.get_json(silent=True) or {}

    recipient = data.get("recipient", "").strip()
    amount = data.get("amount")
    transaction_type = data.get("transaction_type")
    new_recipient = data.get("new_recipient")

    # Validate recipient
    if not recipient:
        return jsonify({
            "error": "Recipient UPI ID is required."
        }), 400

    # Validate amount
    try:
        amount = float(amount)
    except (ValueError, TypeError):
        return jsonify({
            "error": "Please enter a valid transaction amount."
        }), 400

    if not 0 < amount <= 10000000:
        return jsonify({
            "error": "Transaction amount must be between 1 and 10,000,000."
        }), 400

    if len(recipient) > 100:
        return jsonify({
            "error": "Recipient information is too long."
        }), 400

    if not isinstance(new_recipient, bool):
        return jsonify({
            "error": "Invalid recipient selection."
        }), 400

    connection = None
    cursor = None

    try:
        # Connect to MySQL
        connection = get_db_connection()
        cursor = connection.cursor()

        # Insert transaction into database
        query = """
            INSERT INTO transactions
            (recipient_upi, amount, transaction_type, is_new_recipient)
            VALUES (%s, %s, %s, %s)
        """

        values = (
            recipient,
            amount,
            transaction_type,
            new_recipient
        )

        cursor.execute(query, values)

        # Save changes permanently
        connection.commit()

        transaction_id = cursor.lastrowid

        return jsonify({
            "status": "success",
            "transaction_id": transaction_id,
            "message": "Transaction details saved successfully!",
            "note": "Your transaction record has been stored in SurakshitPay."
        }), 201

    except Exception:
        if connection and connection.is_connected():
            connection.rollback()

        app.logger.exception("Transaction database insertion failed")

        return jsonify({
            "status": "error",
            "error": "Unable to save transaction. Please try again."
        }), 500

    finally:
        if cursor:
            cursor.close()

        if connection and connection.is_connected():
            connection.close()



#API endpoint to retrieve transaction history

@app.route("/api/transactions", methods=["GET"])
def get_transactions():

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        query = """
            SELECT
                transaction_id,
                recipient_upi,
                amount,
                transaction_type,
                is_new_recipient,
                created_at
            FROM transactions
            ORDER BY created_at DESC
        """

        cursor.execute(query)
        transactions = cursor.fetchall()

        # Convert date/time values into JSON-compatible strings
        for transaction in transactions:
            transaction["created_at"] = (
                transaction["created_at"].isoformat()
                if transaction["created_at"] else None
            )

        return jsonify({
            "status": "success",
            "total_transactions": len(transactions),
            "transactions": transactions
        }), 200

    except Exception:
        app.logger.exception("Unable to retrieve transaction history")

        return jsonify({
            "status": "error",
            "error": "Unable to retrieve transaction history."
        }), 500

    finally:
        if cursor:
            cursor.close()

        if connection and connection.is_connected():
            connection.close()

# Run the Flask application

if __name__ == "__main__":
    app.run(debug=True, port=5000)