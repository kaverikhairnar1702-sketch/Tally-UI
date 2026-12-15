
function formatCurrency(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function ReportTable({ vouchers }) {
  if (vouchers.length === 0) {
    return (
      <div className="report-empty">
        No voucher records found for the selected filters.
      </div>
    );
  }

  return (
    <div className="report-table-wrapper">
      <table className="report-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Voucher Type</th>
            <th>Party</th>
            <th>Narration</th>
            <th>Amount</th>
          </tr>
        </thead>

        <tbody>
          {vouchers.map((voucher, index) => (
            <tr key={voucher.id || index}>
              <td>{voucher.date || "—"}</td>
              <td>
                <span className="report-type">
                  {voucher.type || "Other"}
                </span>
              </td>
              <td>{voucher.party || "—"}</td>
              <td>{voucher.narration || "—"}</td>
              <td>
                <strong>{formatCurrency(voucher.amount)}</strong>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ReportTable;
