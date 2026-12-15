
import { useMemo, useState } from "react";
import VoucherForm from "../components/vouchers/VoucherForm";
import VoucherTable from "../components/vouchers/VoucherTable";

import {
  getVouchers,
  addVoucher,
  updateVoucher,
  deleteVoucher
} from "../services/voucherService";

import "./Vouchers.css";

export default function Vouchers() {
  const [vouchers, setVouchers] = useState(getVouchers);
  const [showForm, setShowForm] = useState(false);
  const [editingVoucher, setEditingVoucher] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredVouchers = useMemo(() => {
    return vouchers.filter((voucher) => {
      const matchesSearch =
        `${voucher.voucherNo} ${voucher.party} ${voucher.type}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || voucher.type === filter;

      return matchesSearch && matchesFilter;
    });
  }, [vouchers, search, filter]);

  const handleSave = (data) => {
    let updated;

    if (editingVoucher) {
      updated = updateVoucher(editingVoucher.id, data);
    } else {
      const nextNumber =
        Math.max(0, ...vouchers.map(v => Number(v.id) || 0)) + 1;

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

  return (
    <div className="vouchers-page">

      <div className="voucher-page-header">
        <div>
          <h2>Voucher Management</h2>
          <p>Create and manage your financial transactions.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => {
            setEditingVoucher(null);
            setShowForm(true);
          }}
        >
          + Create Voucher
        </button>
      </div>

      <div className="voucher-summary">
        <div>
          <span>Total Vouchers</span>
          <h2>{vouchers.length}</h2>
        </div>

        <div>
          <span>Total Transaction Amount</span>
          <h2>₹{totalAmount.toLocaleString("en-IN")}</h2>
        </div>
      </div>

      <div className="voucher-toolbar">
        <input
          type="search"
          placeholder="Search voucher, party or type..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          {["All", "Sales", "Purchase", "Receipt", "Payment", "Contra", "Journal"].map(type => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </div>

      <VoucherTable
        vouchers={filteredVouchers}
        onEdit={(voucher) => {
          setEditingVoucher(voucher);
          setShowForm(true);
        }}
        onDelete={handleDelete}
      />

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
