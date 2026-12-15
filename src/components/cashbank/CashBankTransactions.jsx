
import { useState } from "react";

function CashBankTransactions({ accounts, transactions, onAdd }) {
  const [form, setForm] = useState({
    accountId: "",
    type: "Deposit",
    amount: "",
    date: new Date().toISOString().slice(0, 10),
    description: "",
  });

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.accountId || !form.amount || Number(form.amount) <= 0) {
      alert("Select an account and enter an amount greater than zero.");
      return;
    }

    onAdd({
      ...form,
      amount: Number(form.amount),
    });

    setForm({
      accountId: "",
      type: "Deposit",
      amount: "",
      date: new Date().toISOString().slice(0, 10),
      description: "",
    });
  }

  const accountName = (id) =>
    accounts.find((account) => account.id === id)?.name || "Unknown account";

  return (
    <section className="cb-section">
      <h3>Record Transaction</h3>

      {accounts.length === 0 ? (
        <p className="cb-empty">Create an account before recording transactions.</p>
      ) : (
        <form className="cb-transaction-form" onSubmit={handleSubmit}>
          <select
            value={form.accountId}
            onChange={(e) =>
              setForm({ ...form, accountId: e.target.value })
            }
            required
          >
            <option value="">Select Account</option>
            {accounts.map((account) => (
              <option key={account.id} value={account.id}>
                {account.name}
              </option>
            ))}
          </select>

          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="Deposit">Deposit</option>
            <option value="Withdrawal">Withdrawal</option>
          </select>

          <input
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            required
          />

          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            required
          />

          <input
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />

          <button type="submit" className="cb-primary-btn">
            Add Transaction
          </button>
        </form>
      )}

      <h3 className="cb-history-title">Transaction History</h3>

      {transactions.length === 0 ? (
        <p className="cb-empty">No transactions recorded yet.</p>
      ) : (
        <div className="cb-table-wrapper">
          <table className="cb-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Account</th>
                <th>Type</th>
                <th>Description</th>
                <th>Amount</th>
              </tr>
            </thead>

            <tbody>
              {[...transactions].reverse().map((transaction) => (
                <tr key={transaction.id}>
                  <td>{transaction.date}</td>
                  <td>{accountName(transaction.accountId)}</td>
                  <td>
                    <span
                      className={`cb-type ${transaction.type.toLowerCase()}`}
                    >
                      {transaction.type}
                    </span>
                  </td>
                  <td>{transaction.description || "—"}</td>
                  <td>
                    <strong>₹{Number(transaction.amount).toLocaleString("en-IN")}</strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default CashBankTransactions;
