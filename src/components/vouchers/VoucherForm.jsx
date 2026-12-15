
import { useEffect, useState } from "react";
import "./VoucherForm.css";

const initialForm = {
  type: "Sales",
  date: new Date().toISOString().slice(0, 10),
  party: "",
  amount: "",
  paymentMode: "Cash",
  narration: ""
};

export default function VoucherForm({
  editingVoucher,
  onSave,
  onCancel
}) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (editingVoucher) {
      setForm({
        ...initialForm,
        ...editingVoucher
      });
    } else {
      setForm(initialForm);
    }
  }, [editingVoucher]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.party.trim() || Number(form.amount) <= 0) {
      alert("Please enter a party name and valid amount.");
      return;
    }

    onSave({
      ...form,
      amount: Number(form.amount)
    });
  };

  return (
    <div className="voucher-modal-overlay">
      <form className="voucher-form" onSubmit={handleSubmit}>
        <div className="form-header">
          <h2>
            {editingVoucher ? "Edit Voucher" : "Create Voucher"}
          </h2>
          <button type="button" onClick={onCancel}>✕</button>
        </div>

        <label>Voucher Type</label>
        <select name="type" value={form.type} onChange={handleChange}>
          {["Sales", "Purchase", "Receipt", "Payment", "Contra", "Journal"].map(type => (
            <option key={type}>{type}</option>
          ))}
        </select>

        <label>Date</label>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <label>Party / Ledger Name</label>
        <input
          name="party"
          value={form.party}
          onChange={handleChange}
          placeholder="Enter party name"
          required
        />

        <label>Amount (₹)</label>
        <input
          type="number"
          name="amount"
          value={form.amount}
          onChange={handleChange}
          min="0.01"
          step="0.01"
          placeholder="Enter amount"
          required
        />

        <label>Payment Mode</label>
        <select
          name="paymentMode"
          value={form.paymentMode}
          onChange={handleChange}
        >
          <option>Cash</option>
          <option>Bank</option>
          <option>UPI</option>
          <option>Credit</option>
        </select>

        <label>Narration</label>
        <textarea
          name="narration"
          value={form.narration}
          onChange={handleChange}
          placeholder="Enter transaction details"
        />

        <div className="form-actions">
          <button type="button" onClick={onCancel}>
            Cancel
          </button>

          <button type="submit">
            {editingVoucher ? "Update Voucher" : "Save Voucher"}
          </button>
        </div>
      </form>
    </div>
  );
}
