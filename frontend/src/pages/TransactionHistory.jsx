
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  RefreshCw,
  History,
  Search,
  IndianRupee,
  ArrowDownUp,
  LoaderCircle,
  AlertCircle
} from "lucide-react";

import "./TransactionHistory.css";

function TransactionHistory({ onBack }) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const fetchTransactions = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/api/transactions"
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to load transactions.");
      }

      setTransactions(data.transactions || []);
    } catch (err) {
      setError(
        "Unable to load transaction history. Please check whether Flask is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const filteredTransactions = transactions.filter((transaction) =>
    transaction.recipient_upi
      .toLowerCase()
      .includes(search.toLowerCase()) ||
    String(transaction.transaction_id).includes(search)
  );

  const totalAmount = transactions.reduce(
    (total, transaction) => total + Number(transaction.amount),
    0
  );

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short"
    });
  };

  return (
    <div className="history-page">

      <button className="history-back" onClick={onBack}>
        <ArrowLeft size={18} />
        Back to Dashboard
      </button>

      <div className="history-heading">
        <div className="history-heading-icon">
          <History size={29} />
        </div>

        <div>
          <h1>Transaction History</h1>
          <p>Review your previously submitted transaction assessments.</p>
        </div>
      </div>

      <div className="history-summary">

        <div className="summary-card">
          <div className="summary-icon blue">
            <History size={23} />
          </div>
          <div>
            <p>Total Transactions</p>
            <h2>{transactions.length}</h2>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon green">
            <IndianRupee size={23} />
          </div>
          <div>
            <p>Total Submitted Amount</p>
            <h2>
              ₹{totalAmount.toLocaleString("en-IN", {
                maximumFractionDigits: 2
              })}
            </h2>
          </div>
        </div>

      </div>

      <div className="history-table-card">

        <div className="history-table-heading">
          <div>
            <h2>Recent Transactions</h2>
            <p>Records retrieved from SurakshitPay MySQL database.</p>
          </div>

          <button
            className="refresh-button"
            onClick={fetchTransactions}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        <div className="history-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by UPI ID or transaction ID..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        {loading && (
          <div className="history-status">
            <LoaderCircle size={23} />
            Loading transaction records...
          </div>
        )}

        {error && (
          <div className="history-error">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {!loading && !error && (
          <div className="history-table-wrapper">
            <table className="history-table">
              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Recipient UPI</th>
                  <th>Amount</th>
                  <th>Transaction Type</th>
                  <th>New Recipient</th>
                  <th>Date & Time</th>
                </tr>
              </thead>

              <tbody>
                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map((transaction) => (
                    <tr key={transaction.transaction_id}>
                      <td>#{transaction.transaction_id}</td>

                      <td className="recipient-cell">
                        {transaction.recipient_upi}
                      </td>

                      <td className="amount-cell">
                        ₹{Number(transaction.amount).toLocaleString("en-IN", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2
                        })}
                      </td>

                      <td>{transaction.transaction_type || "N/A"}</td>

                      <td>
                        <span className={
                          transaction.is_new_recipient
                            ? "new-badge"
                            : "existing-badge"
                        }>
                          {transaction.is_new_recipient ? "Yes" : "No"}
                        </span>
                      </td>

                      <td>{formatDate(transaction.created_at)}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="empty-history">
                      No matching transaction records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {!loading && !error && (
          <div className="history-footer">
            Showing {filteredTransactions.length} of {transactions.length} records
          </div>
        )}

      </div>

      <p className="history-disclaimer">
        These records represent transaction information submitted for
        risk assessment. They do not represent completed UPI payments.
      </p>

    </div>
  );
}

export default TransactionHistory;
