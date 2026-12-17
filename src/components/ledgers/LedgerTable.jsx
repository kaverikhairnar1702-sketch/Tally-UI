
import { Pencil, Trash2, BookOpen } from "lucide-react";

const formatAmount = (amount) =>
  Number(amount || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

export default function LedgerTable({ ledgers, onEdit, onDelete }) {
  return (
    <div className="ledger-table-wrapper">
      <table className="ledger-table">
        <thead>
          <tr>
            <th>LEDGER NAME</th>
            <th>ACCOUNT GROUP</th>
            <th>OPENING BALANCE</th>
            <th>BALANCE TYPE</th>
            <th>PHONE NUMBER</th>
            <th className="ledger-action-heading">ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {ledgers.length === 0 ? (
            <tr>
              <td colSpan="6">
                <div className="ledger-empty-state">
                  <div className="ledger-empty-icon">
                    <BookOpen size={26} />
                  </div>
                  <h3>No ledgers found</h3>
                  <p>Try another search or create a new ledger.</p>
                </div>
              </td>
            </tr>
          ) : (
            ledgers.map((ledger) => (
              <tr key={ledger.id}>
                <td>
                  <div className="ledger-name-cell">
                    <div className="ledger-avatar">
                      {(ledger.name || "L").charAt(0).toUpperCase()}
                    </div>
                    <span>{ledger.name}</span>
                  </div>
                </td>

                <td>
                  <span className="ledger-group-badge">
                    {ledger.group || "—"}
                  </span>
                </td>

                <td className="ledger-amount">
                  ₹{formatAmount(ledger.openingBalance)}
                </td>

                <td>
                  <span
                    className={`ledger-balance-badge ${
                      (ledger.balanceType || "debit").toLowerCase()
                    }`}
                  >
                    {ledger.balanceType || "Debit"}
                  </span>
                </td>

                <td className="ledger-phone">
                  {ledger.phone || "—"}
                </td>

                <td>
                  <div className="ledger-row-actions">
                    <button
                      className="ledger-edit-action"
                      onClick={() => onEdit(ledger)}
                      title="Edit ledger"
                      aria-label="Edit ledger"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      className="ledger-delete-action"
                      onClick={() => onDelete(ledger.id)}
                      title="Delete ledger"
                      aria-label="Delete ledger"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
