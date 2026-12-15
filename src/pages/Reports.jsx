
import { useEffect, useMemo, useState } from "react";

import ReportSummary from "../components/reports/ReportSummary";
import ReportTable from "../components/reports/ReportTable";

import "./Reports.css";

function Reports() {
  const [vouchers, setVouchers] = useState([]);
  const [search, setSearch] = useState("");
  const [voucherFilter, setVoucherFilter] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  useEffect(() => {
    loadVouchers();

    // Refresh report data when another browser tab changes vouchers.
    function handleStorageChange(event) {
      if (event.key === "tally_vouchers") {
        loadVouchers();
      }
    }

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  function loadVouchers() {
    try {
      const saved = JSON.parse(
        localStorage.getItem("tally_vouchers") || "[]"
      );

      setVouchers(Array.isArray(saved) ? saved : []);
    } catch {
      setVouchers([]);
    }
  }

  const filteredVouchers = useMemo(() => {
    return vouchers.filter((voucher) => {
      const type = String(voucher.type || "").toLowerCase();
      const party = String(voucher.party || "").toLowerCase();
      const narration = String(voucher.narration || "").toLowerCase();
      const searchText = search.toLowerCase();

      const matchesSearch =
        type.includes(searchText) ||
        party.includes(searchText) ||
        narration.includes(searchText);

      const matchesType =
        voucherFilter === "All" ||
        type === voucherFilter.toLowerCase();

      const date = String(voucher.date || "").slice(0, 10);

      const matchesFrom = !fromDate || date >= fromDate;
      const matchesTo = !toDate || date <= toDate;

      return (
        matchesSearch &&
        matchesType &&
        matchesFrom &&
        matchesTo
      );
    });
  }, [vouchers, search, voucherFilter, fromDate, toDate]);

  const summary = useMemo(() => {
    let income = 0;
    let expenses = 0;
    let received = 0;
    let paid = 0;

    filteredVouchers.forEach((voucher) => {
      const type = String(voucher.type || "").toLowerCase();
      const amount = Number(voucher.amount) || 0;

      if (type.includes("sales") || type.includes("income")) {
        income += amount;
      }

      if (type.includes("purchase") || type.includes("expense")) {
        expenses += amount;
      }

      if (
        type.includes("receipt") ||
        type.includes("deposit") ||
        type.includes("sales")
      ) {
        received += amount;
      }

      if (
        type.includes("payment") ||
        type.includes("withdrawal") ||
        type.includes("purchase") ||
        type.includes("expense")
      ) {
        paid += amount;
      }
    });

    return {
      totalVouchers: filteredVouchers.length,
      income,
      expenses,
      profit: income - expenses,
      received,
      paid,
      netCashFlow: received - paid,
      totalAmount: filteredVouchers.reduce(
        (sum, voucher) => sum + (Number(voucher.amount) || 0),
        0
      ),
    };
  }, [filteredVouchers]);

  const voucherTypes = [
    ...new Set(
      vouchers
        .map((voucher) => voucher.type)
        .filter(Boolean)
    ),
  ];

  function resetFilters() {
    setSearch("");
    setVoucherFilter("All");
    setFromDate("");
    setToDate("");
  }

  return (
    <div className="reports-page">
      <div className="reports-header">
        <div>
          <h2>Financial Reports</h2>
          <p>View your business financial summaries and transactions.</p>
        </div>

        <button className="report-refresh-btn" onClick={loadVouchers}>
          ↻ Refresh Reports
        </button>
      </div>

      <ReportSummary summary={summary} />

      <section className="report-section">
        <h3>Cash Flow Summary</h3>

        <div className="cash-flow-grid">
          <div className="cash-flow-card">
            <span>Money Received</span>
            <h2 className="income-text">
              ₹{summary.received.toLocaleString("en-IN")}
            </h2>
          </div>

          <div className="cash-flow-card">
            <span>Money Paid</span>
            <h2 className="expense-text">
              ₹{summary.paid.toLocaleString("en-IN")}
            </h2>
          </div>

          <div className="cash-flow-card">
            <span>Net Cash Flow</span>
            <h2>
              ₹{summary.netCashFlow.toLocaleString("en-IN")}
            </h2>
          </div>
        </div>
      </section>

      <section className="report-section">
        <div className="report-section-heading">
          <div>
            <h3>Transaction Report</h3>
            <p>Search and filter your voucher records.</p>
          </div>

          <button
            className="report-reset-btn"
            onClick={resetFilters}
          >
            Reset Filters
          </button>
        </div>

        <div className="report-filters">
          <input
            type="search"
            placeholder="Search party, type or narration..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={voucherFilter}
            onChange={(e) => setVoucherFilter(e.target.value)}
          >
            <option value="All">All Voucher Types</option>

            {voucherTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <div className="report-date-field">
            <label>From</label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </div>

          <div className="report-date-field">
            <label>To</label>
            <input
              type="date"
              value={toDate}
              min={fromDate || undefined}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>
        </div>

        <div className="report-result-count">
          Showing {filteredVouchers.length} of {vouchers.length} vouchers
        </div>

        <ReportTable vouchers={filteredVouchers} />
      </section>

      <p className="report-note">
        Reports are calculated from saved voucher records in this browser.
        Income, expenses and cash-flow classifications are estimates based
        on voucher type names. They are not yet audited accounting reports.
      </p>
    </div>
  );
}

export default Reports;
