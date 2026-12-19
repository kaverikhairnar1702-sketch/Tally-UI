
import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Wallet,
  TrendingUp,
  TrendingDown,
  Search,
  Filter,
  Plus,
} from "lucide-react";

import LedgerForm from "../components/ledgers/LedgerForm";
import LedgerTable from "../components/ledgers/LedgerTable";

import {
  getLedgers,
  addLedger,
  updateLedger,
  deleteLedger,
} from "../services/ledgerService";

import "./Ledgers.css";

export default function Ledgers() {
  const [ledgers, setLedgers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingLedger, setEditingLedger] = useState(null);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load data from FastAPI
  const loadLedgers = async () => {
    try {
      setError("");
      const data = await getLedgers();
      setLedgers(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Unable to load ledgers.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLedgers();
  }, []);

  // Get unique account groups
  const groups = useMemo(() => {
    return ["All", ...new Set(
      ledgers.map((ledger) => ledger.group).filter(Boolean)
    )];
  }, [ledgers]);

  // Search and filter
  const filteredLedgers = useMemo(() => {
    return ledgers.filter((ledger) => {
      const matchesSearch =
        (ledger.name || "").toLowerCase().includes(search.toLowerCase()) ||
        (ledger.group || "").toLowerCase().includes(search.toLowerCase());

      const matchesGroup =
        filter === "All" || ledger.group === filter;

      return matchesSearch && matchesGroup;
    });
  }, [ledgers, search, filter]);

  // Summary
  const totalDebit = ledgers
    .filter((ledger) => ledger.balanceType === "Debit")
    .reduce((sum, ledger) => sum + Number(ledger.openingBalance || 0), 0);

  const totalCredit = ledgers
    .filter((ledger) => ledger.balanceType === "Credit")
    .reduce((sum, ledger) => sum + Number(ledger.openingBalance || 0), 0);

  const formatAmount = (amount) =>
    Number(amount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  // Create or update
  const handleSave = async (ledgerData) => {
    try {
      setError("");

      if (editingLedger) {
        await updateLedger(editingLedger.id, ledgerData);
      } else {
        await addLedger(ledgerData);
      }

      await loadLedgers();
      setShowForm(false);
      setEditingLedger(null);
    } catch (err) {
      setError(err.message || "Unable to save ledger.");
    }
  };

  // Edit
  const handleEdit = (ledger) => {
    setEditingLedger(ledger);
    setShowForm(true);
  };

  // Delete
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this ledger?")) {
      return;
    }

    try {
      setError("");
      await deleteLedger(id);
      await loadLedgers();
    } catch (err) {
      setError(err.message || "Unable to delete ledger.");
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingLedger(null);
  };

  return (
    <div className="ledgers-page">

      {/* Heading */}
      <div className="ledger-heading">
        <div>
          <p className="ledger-breadcrumb">ACCOUNTS / MASTERS</p>
          <h1>Ledgers</h1>
          <p>Manage your account ledgers and opening balances.</p>
        </div>

        <button
          className="ledger-create-btn"
          onClick={() => {
            setEditingLedger(null);
            setShowForm(true);
          }}
        >
          <Plus size={17} />
          Create Ledger
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="ledger-error">
          {error}
        </div>
      )}

      {/* Summary cards */}
      <div className="ledger-summary-grid">

        <div className="ledger-stat-card">
          <div className="ledger-stat-top">
            <span>Total Ledgers</span>
            <div className="ledger-stat-icon blue">
              <BookOpen size={19} />
            </div>
          </div>
          <h2>{ledgers.length}</h2>
          <p>All registered account ledgers</p>
        </div>

        <div className="ledger-stat-card">
          <div className="ledger-stat-top">
            <span>Total Debit Balances</span>
            <div className="ledger-stat-icon green">
              <TrendingUp size={19} />
            </div>
          </div>
          <h2>₹{formatAmount(totalDebit)}</h2>
          <p>Total debit opening balances</p>
        </div>

        <div className="ledger-stat-card">
          <div className="ledger-stat-top">
            <span>Total Credit Balances</span>
            <div className="ledger-stat-icon purple">
              <TrendingDown size={19} />
            </div>
          </div>
          <h2>₹{formatAmount(totalCredit)}</h2>
          <p>Total credit opening balances</p>
        </div>

      </div>

      {/* Main register panel */}
      <div className="ledger-content-panel">

        <div className="ledger-content-heading">
          <div>
            <h2>Ledger Register</h2>
            <p>View and manage all your account records.</p>
          </div>

          <span className="ledger-record-count">
            {filteredLedgers.length} Records
          </span>
        </div>

        {/* Group tabs */}
        <div className="ledger-group-tabs">
          {groups.map((group) => (
            <button
              key={group}
              className={filter === group ? "active" : ""}
              onClick={() => setFilter(group)}
            >
              {group}
              <span>
                {group === "All"
                  ? ledgers.length
                  : ledgers.filter((ledger) => ledger.group === group).length}
              </span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="ledger-toolbar">
          <div className="ledger-search-box">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search ledger name or group..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="ledger-filter-label">
            <Filter size={15} />
            Account Group
          </div>
        </div>

        {/* Table */}
        <div className="ledger-table-wrapper">
          {loading ? (
            <div className="ledger-empty-state">
              <p>Loading ledgers...</p>
            </div>
          ) : (
            <LedgerTable
              ledgers={filteredLedgers}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>

      </div>

      {/* Create / Edit modal */}
      {showForm && (
        <LedgerForm
          initialData={editingLedger}
          onSave={handleSave}
          onClose={handleCloseForm}
        />
      )}

    </div>
  );
}
