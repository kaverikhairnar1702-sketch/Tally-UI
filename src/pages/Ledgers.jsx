
import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  BookOpen,
  Wallet,
  TrendingUp,
  TrendingDown,
  SlidersHorizontal
} from "lucide-react";

import LedgerForm from "../components/ledgers/LedgerForm";
import LedgerTable from "../components/ledgers/LedgerTable";

import {
  getLedgers,
  addLedger,
  updateLedger,
  deleteLedger
} from "../services/ledgerService";

import "./Ledgers.css";

const currency = (amount) =>
  Number(amount || 0).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
  });

export default function Ledgers() {
  const [ledgers, setLedgers] = useState(getLedgers);
  const [showForm, setShowForm] = useState(false);
  const [editingLedger, setEditingLedger] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const groups = useMemo(
    () => [...new Set(ledgers.map((ledger) => ledger.group).filter(Boolean))],
    [ledgers]
  );

  const filteredLedgers = useMemo(() => {
    return ledgers.filter((ledger) => {
      const matchesSearch =
        `${ledger.name || ""} ${ledger.group || ""}`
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

  return (
    <div className="ledgers-page">
      <div className="ledger-heading">
        <div>
          <div className="ledger-breadcrumb">ACCOUNTS / MASTERS</div>
          <h1>Ledgers</h1>
          <p>Manage your business accounts, groups and opening balances.</p>
        </div>

        <button
          className="ledger-create-btn"
          onClick={() => {
            setEditingLedger(null);
            setShowForm(true);
          }}
        >
          <Plus size={18} />
          Create Ledger
        </button>
      </div>

      <div className="ledger-summary-grid">
        <div className="ledger-stat-card">
          <div className="ledger-stat-top">
            <span>Total Ledgers</span>
            <div className="ledger-stat-icon blue">
              <BookOpen size={19} />
            </div>
          </div>
          <h2>{ledgers.length}</h2>
          <p>Registered business accounts</p>
        </div>

        <div className="ledger-stat-card">
          <div className="ledger-stat-top">
            <span>Total Debit Balances</span>
            <div className="ledger-stat-icon green">
              <TrendingUp size={19} />
            </div>
          </div>
          <h2>{currency(totalDebit)}</h2>
          <p>Opening debit balances</p>
        </div>

        <div className="ledger-stat-card">
          <div className="ledger-stat-top">
            <span>Total Credit Balances</span>
            <div className="ledger-stat-icon purple">
              <TrendingDown size={19} />
            </div>
          </div>
          <h2>{currency(totalCredit)}</h2>
          <p>Opening credit balances</p>
        </div>
      </div>

      <section className="ledger-content-panel">
        <div className="ledger-content-heading">
          <div>
            <h2>Ledger Register</h2>
            <p>View and manage all your account ledgers.</p>
          </div>

          <span className="ledger-record-count">
            {filteredLedgers.length} Records
          </span>
        </div>

        <div className="ledger-group-tabs">
          <button
            className={filter === "All" ? "active" : ""}
            onClick={() => setFilter("All")}
          >
            All Groups
            <span>{ledgers.length}</span>
          </button>

          {groups.map((group) => (
            <button
              key={group}
              className={filter === group ? "active" : ""}
              onClick={() => setFilter(group)}
            >
              {group}
            </button>
          ))}
        </div>

        <div className="ledger-toolbar">
          <div className="ledger-search-box">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search ledger name or group..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="ledger-filter-label">
            <SlidersHorizontal size={16} />
            <span>{filter === "All" ? "All groups" : filter}</span>
          </div>
        </div>

        <LedgerTable
          ledgers={filteredLedgers}
          onEdit={(ledger) => {
            setEditingLedger(ledger);
            setShowForm(true);
          }}
          onDelete={handleDelete}
        />
      </section>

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
