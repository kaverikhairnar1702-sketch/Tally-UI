
function formatCurrency(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function StatementTable({ transactions }) {
  if (transactions.length === 0) {
    return (
      <div className="statement-empty">
        No transactions found for the selected filters.
      </div>
    );
  }

  return (
    <div className="statement-table-wrapper">
      <table className="statement-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Voucher Type</th>
            <th>Party</th>
            <th>Narration</th>
            <th>Debit</th>
            <th>Credit</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((item, index) => (
            <tr key={item.id || index}>
              <td>{item.date || "—"}</td>
              <td>{item.type || "Other"}</td>
              <td>{item.party || "—"}</td>
              <td>{item.narration || "—"}</td>
              <td>{formatCurrency(item.debit)}</td>
              <td>{formatCurrency(item.credit)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StatementTable;
