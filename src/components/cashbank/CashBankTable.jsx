
function formatAmount(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function CashBankTable({ accounts, onEdit, onDelete }) {
  if (accounts.length === 0) {
    return <div className="cb-empty">No cash or bank accounts found.</div>;
  }

  return (
    <div className="cb-table-wrapper">
      <table className="cb-table">
        <thead>
          <tr>
            <th>Account Name</th>
            <th>Type</th>
            <th>Bank Details</th>
            <th>Opening Balance</th>
            <th>Current Balance</th>
            <th>Actions</th>
          </tr>CashBankTable.jsx
        </thead>

        <tbody>
          {accounts.map((account) => (
            <tr key={account.id}>
              <td>
                <strong>{account.name}</strong>
              </td>

              <td>
                <span className={`cb-type ${account.type.toLowerCase()}`}>
                  {account.type}
                </span>
              </td>

              <td>
                {account.type === "Bank"
                  ? `${account.bankName || "-"} / ${account.branch || "-"}`
                  : "—"}
              </td>

              <td>
                {formatAmount(account.openingBalance)} {account.balanceType}
              </td>

              <td>
                <strong>{formatAmount(account.currentBalance)}</strong>
              </td>

              <td>
                <div className="cb-actions">
                  <button onClick={() => onEdit(account)}>Edit</button>
                  <button
                    className="cb-delete-btn"
                    onClick={() => onDelete(account.id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CashBankTable;
