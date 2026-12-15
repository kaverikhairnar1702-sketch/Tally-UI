
import { Pencil, Trash2 } from "lucide-react";

export default function LedgerTable({
  ledgers,
  onEdit,
  onDelete
}) {
  const formatAmount = (amount) =>
    Number(amount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

  return (
    <div className="dashboard-panel ledger-table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Ledger Name</th>
            <th>Group</th>
            <th>Opening Balance</th>
            <th>Balance Type</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {ledgers.length === 0 ? (
            <tr>
              <td colSpan="6" className="ledger-empty">
                No ledgers found. Create your first ledger.
              </td>
            </tr>
          ) : (
            ledgers.map((ledger) => (
              <tr key={ledger.id}>
                <td>
                  <strong>{ledger.name}</strong>
                </td>

                <td>{ledger.group}</td>

                <td>
                  ₹{formatAmount(ledger.openingBalance)}
                </td>

                <td>
                  <span className={`balance-badge ${ledger.balanceType.toLowerCase()}`}>
                    {ledger.balanceType}
                  </span>
                </td>

                <td>{ledger.phone || "-"}</td>

                <td>
                  <button
                    className="ledger-action edit"
                    onClick={() => onEdit(ledger)}
                    title="Edit Ledger"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    className="ledger-action delete"
                    onClick={() => onDelete(ledger.id)}
                    title="Delete Ledger"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
