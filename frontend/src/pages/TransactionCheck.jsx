
import { useState } from "react";
import {
  ArrowLeft,
  ShieldCheck,
  IndianRupee,
  UserRound,
  AlertCircle,
  CheckCircle,
  LoaderCircle
} from "lucide-react";

import "./TransactionCheck.css";

function TransactionCheck({ onBack }) {
  const [form, setForm] = useState({
    recipient: "",
    amount: "",
    transactionType: "Person to Person",
    newRecipient: "Yes"
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
    setResult(null);
    setError("");
  };

  const analyseTransaction = async (event) => {
    event.preventDefault();

    setLoading(true);
    setResult(null);
    setError("");

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/api/analyze-transaction",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            recipient: form.recipient.trim(),
            amount: Number(form.amount),
            transaction_type: form.transactionType,
            new_recipient: form.newRecipient === "Yes"
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Analysis request failed.");
      }

      setResult(data);
    } catch (err) {
      setError(
        "Unable to connect to the server. Please check the details properly!."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="transaction-page">

      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={18} />
        Back to Dashboard
      </button>

      <div className="transaction-heading">
        <div className="transaction-icon">
          <ShieldCheck size={30} />
        </div>

        <div>
          <h1>Transaction Safety Check</h1>
          <p>Review transaction details before making a digital payment.</p>
        </div>
      </div>

      <div className="transaction-layout">

        <section className="transaction-form-card">
          <h2>Enter Transaction Details</h2>

          <p className="form-description">
            Provide the following information for risk assessment.
          </p>

          <form onSubmit={analyseTransaction}>

            <label htmlFor="recipient">
              <UserRound size={17} />
              Recipient UPI ID
            </label>

            <input
              id="recipient"
              type="text"
              name="recipient"
              placeholder="example@upi"
              value={form.recipient}
              onChange={handleChange}
              required
              maxLength={100}
            />

            <label htmlFor="amount">
              <IndianRupee size={17} />
              Transaction Amount
            </label>

            <input
              id="amount"
              type="number"
              name="amount"
              placeholder="Enter amount in INR"
              value={form.amount}
              onChange={handleChange}
              min="1"
              max="10000000"
              step="0.01"
              required
            />

            <label htmlFor="transactionType">
              Transaction Type
            </label>

            <select
              id="transactionType"
              name="transactionType"
              value={form.transactionType}
              onChange={handleChange}
            >
              <option>Person to Person</option>
              <option>Person to Merchant</option>
              <option>Online Purchase</option>
              <option>Bill Payment</option>
            </select>

            <label htmlFor="newRecipient">
              Is this a new recipient?
            </label>

            <select
              id="newRecipient"
              name="newRecipient"
              value={form.newRecipient}
              onChange={handleChange}
            >
              <option>Yes</option>
              <option>No</option>
            </select>

            <button
              className="analyse-button"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <LoaderCircle size={19} />
                  Submitting...
                </>
              ) : (
                <>
                  <ShieldCheck size={19} />
                  Analyse Transaction
                </>
              )}
            </button>

          </form>

          {error && (
            <div className="error-message">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          {result && (
            <div className="success-message">
              <CheckCircle size={20} />
              <div>
                <strong>{result.message}</strong>
                <p>{result.note}</p>
              </div>
            </div>
          )}

        </section>

        <aside className="transaction-info-card">
          <div className="info-shield">
            <ShieldCheck size={48} />
          </div>

          <h2>Payment Safety Matters</h2>

          <p>
            SurakshitPay is designed to help users identify
            payment risks before proceeding with digital payments.
          </p>

          <div className="safety-tip">
            <AlertCircle size={19} />
            <span>Always verify the recipient and payment amount.</span>
          </div>

          <div className="safety-tip">
            <ShieldCheck size={19} />
            <span>Never share your UPI PIN or OTP.</span>
          </div>

          <div className="safety-tip">
            <UserRound size={19} />
            <span>Be careful when paying unfamiliar recipients.</span>
          </div>
        </aside>

      </div>

    </div>
  );
}

export default TransactionCheck;
