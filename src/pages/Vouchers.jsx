
import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  ReceiptText,
  IndianRupee,
  TrendingUp,
  SlidersHorizontal
} from "lucide-react";

import VoucherForm from "../components/vouchers/VoucherForm";
import VoucherTable from "../components/vouchers/VoucherTable";

import {
  getVouchers,
  addVoucher,
  updateVoucher,
  deleteVoucher
} from "../services/voucherService";

import "./Vouchers.css";

const voucherTypes = [
  "All",
  "Sales",
  "Purchase",
  "Receipt",
  "Payment",
  "Contra",
  "Journal"
];

const formatCurrency = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2
  })}`;

export default function Vouchers() {
  const [vouchers, setVouchers] = useState(getVouchers);
  const [showForm, setShowForm] = useState(false);
  const [editingVoucher, setEditingVoucher] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredVouchers = useMemo(() => {
    return vouchers.filter((voucher) => {
      const searchText =
        `${voucher.voucherNo || ""} ${voucher.party || ""} ${voucher.type || ""}`
          .toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());
      const matchesFilter = filter === "All" || voucher.type === filter;

      return matchesSearch && matchesFilter;
    });
  }, [vouchers, search, filter]);

  const handleSave = (data) => {
    let updated;

    if (editingVoucher) {
      updated = updateVoucher(editingVoucher.id, data);
    } else {
      const nextNumber =
        Math.max(0, ...vouchers.map((v) => Number(v.id) || 0)) + 1;

      updated = addVoucher({
        ...data,
        id: nextNumber,
        voucherNo: `VCH-${String(nextNumber).padStart(4, "0")}`
      });
    }

    setVouchers(updated);
    setShowForm(false);
    setEditingVoucher(null);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this voucher?")) {
      return;
    }

    setVouchers(deleteVoucher(id));
  };

  const totalAmount = vouchers.reduce(
    (total, voucher) => total + Number(voucher.amount || 0),
    0
  );

  const salesAmount = vouchers
    .filter((voucher) => voucher.type === "Sales")
    .reduce((total, voucher) => total + Number(voucher.amount || 0), 0);

  return (
    <div className="vouchers-page">
      <div className="voucher-heading">
        <div>
          <div className="voucher-breadcrumb">ACCOUNTS / TRANSACTIONS</div>
          <h1>Vouchers</h1>
          <p>Manage, track and organise your business transactions.</p>
        </div>

        <button
          className="voucher-create-btn"
          onClick={() => {
            setEditingVoucher(null);
            setShowForm(true);
          }}
        >
          <Plus size={18} />
          Create Voucher
        </button>
      </div>

      <div className="voucher-summary">
        <div className="voucher-stat-card">
          <div className="voucher-stat-top">
            <span>Total Vouchers</span>
            <div className="voucher-stat-icon blue">
              <ReceiptText size={19} />
            </div>
          </div>
          <h2>{vouchers.length}</h2>
          <p>All recorded transactions</p>
        </div>

        <div className="voucher-stat-card">
          <div className="voucher-stat-top">
            <span>Total Transaction Value</span>
            <div className="voucher-stat-icon purple">
              <IndianRupee size={19} />
            </div>
          </div>
          <h2>{formatCurrency(totalAmount)}</h2>
          <p>Combined voucher amount</p>
        </div>

        <div className="voucher-stat-card">
          <div className="voucher-stat-top">
            <span>Total Sales</span>
            <div className="voucher-stat-icon green">
              <TrendingUp size={19} />
            </div>
          </div>
          <h2>{formatCurrency(salesAmount)}</h2>
          <p>Value of sales vouchers</p>
        </div>
      </div>

      <section className="voucher-content-panel">
        <div className="voucher-content-heading">
          <div>
            <h2>Transaction Register</h2>
            <p>View and manage all your vouchers in one place.</p>
          </div>
          <span className="voucher-record-count">
            {filteredVouchers.length} Records
          </span>
        </div>

        <div className="voucher-type-tabs">
          {voucherTypes.map((type) => (
            <button
              key={type}
              className={filter === type ? "active" : ""}
              onClick={() => setFilter(type)}
            >
              {type}
              {type === "All" && (
                <span>{vouchers.length}</span>
              )}
            </button>
          ))}
        </div>

        <div className="voucher-toolbar">
          <div className="voucher-search-box">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search by voucher number, party or type..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="voucher-filter-label">
            <SlidersHorizontal size={16} />
            <span>{filter === "All" ? "All transactions" : filter}</span>
          </div>
        </div>

        <VoucherTable
          vouchers={filteredVouchers}
          onEdit={(voucher) => {
            setEditingVoucher(voucher);
            setShowForm(true);
          }}
          onDelete={handleDelete}
        />
      </section>

      {showForm && (
        <VoucherForm
          editingVoucher={editingVoucher}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditingVoucher(null);
          }}
        />
      )}
    </div>
  );
}
