
import { useMemo, useState } from "react";

import LedgerForm from "../components/ledgers/LedgerForm";
import LedgerTable from "../components/ledgers/LedgerTable";

import {
  getLedgers,
  addLedger,
  updateLedger,
  deleteLedger
} from "../services/ledgerService";

import "./Ledgers.css";

export default function Ledgers() {
  const [ledgers, setLedgers] = useState(getLedgers);
  const [showForm, setShowForm] = useState(false);
  const [editingLedger, setEditingLedger] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredLedgers = useMemo(() => {
    return ledgers.filter((ledger) => {
      const matchesSearch =
        `${ledger.name} ${ledger.group}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || ledger.group === filter;

      return matchesSearch && matchesFilter;
    });
  }, [ledgers, search, filter]);

  const handleSave = (data) => {
    const duplicate = ledgers.some(
      (ledger) =>
        ledger.name.toLowerCase() === data.name.toLowerCase() &&
        ledger.id !== editingLedger?.id
    );

    if (duplicate) {
      alert("A ledger with this name already exists.");
      return;
    }

    let updated;

    if (editingLedger) {
      updated = updateLedger(editingLedger.id, data);
    } else {
      const id = `LED-${Date.now()}`;

      updated = addLedger({
        ...data,
        id,
        createdAt: new Date().toISOString()
      });
    }

    setLedgers(updated);
    setShowForm(false);
    setEditingLedger(null);
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this ledger?"
    );

    if (!confirmed) return;

    setLedgers(deleteLedger(id));
  };

  const totalLedgers = ledgers.length;

  const totalDebit = ledgers
    .filter((ledger) => ledger.balanceType === "Debit")
    .reduce(
      (sum, ledger) => sum + Number(ledger.openingBalance || 0),
      0
    );

  const totalCredit = ledgers
    .filter((ledger) => ledger.balanceType === "Credit")
    .reduce(
      (sum, ledger) => sum + Number(ledger.openingBalance || 0),
      0
    );

  const currency = (amount) =>
    Number(amount).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2
    });

  return (
    <div className="ledgers-page">

      <div className="ledger-page-header">
        <div>
          <h2>Ledger Management</h2>
          <p>Create and manage your business accounts.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => {
            setEditingLedger(null);
            setShowForm(true);
          }}
        >
          + Create Ledger
        </button>
      </div>

      <div className="ledger-summary-grid">
        <div className="ledger-summary-card">
          <span>Total Ledgers</span>
          <h2>{totalLedgers}</h2>
          <p>Registered accounts</p>
        </div>

        <div className="ledger-summary-card">
          <span>Total Debit Balances</span>
          <h2>{currency(totalDebit)}</h2>
          <p>Opening debit balances</p>
        </div>

        <div className="ledger-summary-card">
          <span>Total Credit Balances</span>
          <h2>{currency(totalCredit)}</h2>
          <p>Opening credit balances</p>
        </div>
      </div>

      <div className="ledger-toolbar">
        <input
          type="search"
          placeholder="Search ledger name or group..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Groups</option>
          {[...new Set(ledgers.map((ledger) => ledger.group))].map(
            (group) => (
              <option key={group} value={group}>
                {group}
              </option>
            )
          )}
        </select>
      </div>

      <LedgerTable
        ledgers={filteredLedgers}
        onEdit={(ledger) => {
          setEditingLedger(ledger);
          setShowForm(true);
        }}
        onDelete={handleDelete}
      />

      {showForm && (
        <LedgerForm
          editingLedger={editingLedger}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditingLedger(null);
          }}
        />
      )}

    </div>
  );
}
