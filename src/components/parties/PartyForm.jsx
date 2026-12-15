
import { useEffect, useState } from "react";

const emptyForm = {
  name: "",
  type: "Customer",
  phone: "",
  email: "",
  gstin: "",
  address: "",
  openingBalance: "0",
  balanceType: "Debit",
};

function PartyForm({ initialData, onSave, onCancel }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    setForm(initialData ? { ...emptyForm, ...initialData } : emptyForm);
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const openingBalance = Number(form.openingBalance);

    if (!form.name.trim()) {
      alert("Please enter party name.");
      return;
    }

    if (!Number.isFinite(openingBalance) || openingBalance < 0) {
      alert("Enter a valid opening balance.");
      return;
    }

    onSave({
      ...form,
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      gstin: form.gstin.trim().toUpperCase(),
      address: form.address.trim(),
      openingBalance,
    });
  };

  return (
    <form className="party-form" onSubmit={handleSubmit}>
      <div className="party-form-grid">
        <div className="form-group">
          <label>Party Name *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter customer or supplier name"
            required
          />
        </div>

        <div className="form-group">
          <label>Party Type</label>
          <select name="type" value={form.type} onChange={handleChange}>
            <option value="Customer">Customer</option>
            <option value="Supplier">Supplier</option>
          </select>
        </div>

        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
          />
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter email"
          />
        </div>

        <div className="form-group">
          <label>GSTIN</label>
          <input
            name="gstin"
            value={form.gstin}
            onChange={handleChange}
            placeholder="Enter GSTIN (optional)"
            maxLength={15}
          />
        </div>

        <div className="form-group">
          <label>Opening Balance (₹)</label>
          <input
            type="number"
            min="0"
            step="any"
            name="openingBalance"
            value={form.openingBalance}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Balance Type</label>
          <select
            name="balanceType"
            value={form.balanceType}
            onChange={handleChange}
          >
            <option value="Debit">Debit</option>
            <option value="Credit">Credit</option>
          </select>
        </div>

        <div className="form-group party-address">
          <label>Address</label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Enter address"
            rows={3}
          />
        </div>
      </div>

      <div className="party-form-actions">
        <button type="button" className="btn-cancel" onClick={onCancel}>
          Cancel
        </button>

        <button type="submit" className="btn-primary">
          {initialData ? "Update Party" : "Save Party"}
        </button>
      </div>
    </form>
  );
}

export default PartyForm;
