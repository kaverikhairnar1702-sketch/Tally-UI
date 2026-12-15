
function formatCurrency(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function ReportSummary({ summary }) {
  const cards = [
    {
      title: "Total Vouchers",
      value: summary.totalVouchers,
      description: "Recorded transactions",
    },
    {
      title: "Total Income",
      value: formatCurrency(summary.income),
      description: "Sales and income vouchers",
    },
    {
      title: "Total Expenses",
      value: formatCurrency(summary.expenses),
      description: "Purchase and expense vouchers",
    },
    {
      title: "Estimated Profit",
      value: formatCurrency(summary.profit),
      description: "Income minus expenses",
    },
  ];

  return (
    <div className="report-summary-grid">
      {cards.map((card) => (
        <div className="report-summary-card" key={card.title}>
          <span>{card.title}</span>
          <h2>{card.value}</h2>
          <small>{card.description}</small>
        </div>
      ))}
    </div>
  );
}

export default ReportSummary;
