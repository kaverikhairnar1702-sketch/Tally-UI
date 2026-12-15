
function StatementFilters({
  search,
  setSearch,
  fromDate,
  setFromDate,
  toDate,
  setToDate,
  statementType,
  setStatementType,
  onReset,
}) {
  return (
    <div className="statement-filters">
      <input
        type="search"
        placeholder="Search party or narration..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={statementType}
        onChange={(e) => setStatementType(e.target.value)}
      >
        <option value="All">All Statements</option>
        <option value="Customer">Customer</option>
        <option value="Supplier">Supplier</option>
      </select>

      <div className="statement-date-field">
        <label>From Date</label>
        <input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
        />
      </div>

      <div className="statement-date-field">
        <label>To Date</label>
        <input
          type="date"
          min={fromDate || undefined}
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
        />
      </div>

      <button type="button" onClick={onReset}>
        Reset
      </button>
    </div>
  );
}

export default StatementFilters;
