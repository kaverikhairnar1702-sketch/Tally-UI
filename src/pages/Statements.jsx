
import { useEffect, useMemo, useState } from "react";

import StatementFilters from "../components/statements/StatementFilters";
import StatementTable from "../components/statements/StatementTable";

import "./Statements.css";

function formatCurrency(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function Statements() {
  const [vouchers, setVouchers] = useState([]);
  const [parties, setParties] = useState([]);

  const [selectedParty, setSelectedParty] = useState("");
  const [search, setSearch] = useState("");
  const [statementType, setStatementType] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  function loadData() {
    try {
      const savedVouchers = JSON.parse(
        localStorage.getItem("tally_vouchers") || "[]"
      );

      const savedParties = JSON.parse(
        localStorage.getItem("tally_parties") || "[]"
      );

      setVouchers(Array.isArray(savedVouchers) ? savedVouchers : []);
      setParties(Array.isArray(savedParties) ? savedParties : []);
    } catch {
      setVouchers([]);
      setParties([]);
    }
  }

  useEffect(() => {
    loadData();

    function handleStorageChange(event) {
      if (
        event.key === "tally_vouchers" ||
        event.key === "tally_parties"
      ) {
        loadData();
      }
    }

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const visibleParties = useMemo(() => {
    return parties.filter((party) => {
      return (
        statementType === "All" ||
        party.type === statementType
      );
    });
  }, [parties, statementType]);

  const partyTransactions = useMemo(() => {
    return vouchers.filter((voucher) => {
      const partyName = String(voucher.party || "");

      const matchesParty =
        selectedParty === "" ||
        partyName.toLowerCase() === selectedParty.toLowerCase();

      const matchesSearch =
        partyName.toLowerCase().includes(search.toLowerCase()) ||
        String(voucher.narration || "")
          .toLowerCase()
          .includes(search.toLowerCase());

      const date = String(voucher.date || "").slice(0, 10);

      const matchesFrom = !fromDate || date >= fromDate;
      const matchesTo = !toDate || date <= toDate;

      return (
        matchesParty &&
        matchesSearch &&
        matchesFrom &&
        matchesTo
      );
    });
  }, [vouchers, selectedParty, search, fromDate, toDate]);

  const openingBalance = useMemo(() => {
    const party = parties.find(
      (item) =>
        item.name.toLowerCase() === selectedParty.toLowerCase()
    );

    if (!party) return 0;

    const amount = Number(party.openingBalance) || 0;

    return party.balanceType === "Credit" ? -amount : amount;
  }, [parties, selectedParty]);

  const statementRows = useMemo(() => {
    return [...partyTransactions]
      .sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")))
      .map((voucher) => {
        const type = String(voucher.type || "").toLowerCase();
        const amount = Number(voucher.amount) || 0;

        const isCredit =
          type.includes("receipt") ||
          type.includes("sales") ||
          type.includes("income");

        return {
          ...voucher,
          debit: isCredit ? 0 : amount,
          credit: isCredit ? amount : 0,
        };
      });
  }, [partyTransactions]);

  const totals = useMemo(() => {
    const debit = statementRows.reduce(
      (sum, item) => sum + item.debit,
      0
    );

    const credit = statementRows.reduce(
      (sum, item) => sum + item.credit,
      0
    );

    return {
      debit,
      credit,
      closingBalance: openingBalance + debit - credit,
    };
  }, [statementRows, openingBalance]);

  function resetFilters() {
    setSearch("");
    setSelectedParty("");
    setStatementType("All");
    setFromDate("");
    setToDate("");
  }

  function handlePrint() {
    window.print();
  }

  return (
    <div className="statements-page">
      <div className="statements-header">
        <div>
          <h2>Statements</h2>
          <p>View party-wise transaction statements.</p>
        </div>

        <div className="statement-header-actions">
          <button onClick={loadData}>↻ Refresh</button>
          <button className="statement-print-btn" onClick={handlePrint}>
            Print Statement
          </button>
        </div>
      </div>

      <section className="statement-section">
        <h3>Statement Filters</h3>

        <StatementFilters
          search={search}
          setSearch={setSearch}
          fromDate={fromDate}
          setFromDate={setFromDate}
          toDate={toDate}
          setToDate={setToDate}
          statementType={statementType}
          setStatementType={setStatementType}
          onReset={resetFilters}
        />

        <div className="statement-party-selector">
          <label>Select Party</label>

          <select
            value={selectedParty}
            onChange={(e) => setSelectedParty(e.target.value)}
          >
            <option value="">All Parties</option>

            {visibleParties.map((party) => (
              <option key={party.id || party.name} value={party.name}>
                {party.name} ({party.type})
              </option>
            ))}
          </select>
        </div>
      </section>

      <div className="statement-summary-grid">
        <div className="statement-summary-card">
          <span>Opening Balance</span>
          <h2>{formatCurrency(openingBalance)}</h2>
        </div>

        <div className="statement-summary-card">
          <span>Total Debit</span>
          <h2>{formatCurrency(totals.debit)}</h2>
        </div>

        <div className="statement-summary-card">
          <span>Total Credit</span>
          <h2>{formatCurrency(totals.credit)}</h2>
        </div>

        <div className="statement-summary-card">
          <span>Closing Balance</span>
          <h2>{formatCurrency(totals.closingBalance)}</h2>
        </div>
      </div>

      <section className="statement-section">
        <div className="statement-section-heading">
          <div>
            <h3>Transaction Statement</h3>
            <p>{selectedParty || "All Parties"}</p>
          </div>

          <span className="statement-count">
            {statementRows.length} Transactions
          </span>
        </div>

        <StatementTable transactions={statementRows} />
      </section>

      <p className="statement-note">
        This is a basic party statement calculated from voucher types and
        party opening balances. It is not yet a complete double-entry
        ledger statement.
      </p>
    </div>
  );
}

export default Statements;
