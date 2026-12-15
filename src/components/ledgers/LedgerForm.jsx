
import { useEffect, useState } from "react";

const initialForm = {
  name: "",
  group: "Sundry Debtors",
  openingBalance: "",
  balanceType: "Debit",
  phone: "",
  email: ""
};

export default function LedgerForm({
  editingLedger,
  onSave,
  onCancel
}) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    setForm(
      editingLedger
        ? { ...initialForm, ...editingLedger }
        : initialForm
    );
  }, [editingLedger]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      alert("Please enter ledger name.");
      return;
    }

    onSave({
      ...form,
      name: form.name.trim(),
      openingBalance: Number(form.openingBalance || 0)
    });
  };

  return (
    <div className="ledger-modal-overlay">
      <form className="ledger-form" onSubmit={handleSubmit}>
        <div className="ledger-form-header">
          <h2>{editingLedger ? "Edit Ledger" : "Create Ledger"}</h2>
          <button type="button" onClick={onCancel}>✕</button>
        </div>

        <label>Ledger Name *</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter ledger name"
          required
        />

        <label>Under Group *</label>
        <select
          name="group"
          value={form.group}
          onChange={handleChange}
        >
          <option>Sundry Debtors</option>
          <option>Sundry Creditors</option>
          <option>Cash-in-Hand</option>
          <option>Bank Accounts</option>
          <option>Sales Accounts</option>
          <option>Purchase Accounts</option>
          <option>Direct Expenses</option>
          <option>Indirect Expenses</option>
          <option>Direct Incomes</option>
          <option>Indirect Incomes</option>
          <option>Capital Account</option>
          <option>Fixed Assets</option>
          <option>Current Assets</option>
          <option>Current Liabilities</option>
        </select>

        <label>Opening Balance (₹)</label>
        <input
          type="number"
          name="openingBalance"
          min="0"
          step="0.01"
          value={form.openingBalance}
          onChange={handleChange}
          placeholder="Enter opening balance"
        />

        <label>Balance Type</label>
        <select
          name="balanceType"
          value={form.balanceType}
          onChange={handleChange}
        >
          <option value="Debit">Debit</option>
          <option value="Credit">Credit</option>
        </select>

        <label>Phone Number</label>
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Enter phone number"
        />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter email address"
        />

        <div className="ledger-form-actions">
          <button type="button" onClick={onCancel}>
            Cancel
          </button>

          <button type="submit">
            {editingLedger ? "Update Ledger" : "Save Ledger"}
          </button>
        </div>
      </form>
    </div>
  );
}
