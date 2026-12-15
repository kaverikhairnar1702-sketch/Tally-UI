
import { useState } from "react";

const initialForm = {
  name: "",
  type: "Cash",
  bankName: "",
  accountNumber: "",
  branch: "",
  openingBalance: "",
  balanceType: "Debit",
};

function CashBankForm({ onSubmit, onCancel, initialData }) {
  const [form, setForm] = useState(initialData || initialForm);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name.trim()) {
      alert("Please enter account name.");
      return;
    }

    if (Number(form.openingBalance) < 0 || form.openingBalance === "") {
      alert("Please enter a valid opening balance.");
      return;
    }

    onSubmit({
      ...form,
      name: form.name.trim(),
      openingBalance: Number(form.openingBalance),
    });
  }

  return (
    <form className="cb-form" onSubmit={handleSubmit}>
      <div className="cb-form-grid">
        <div className="cb-field">
          <label>Account Name *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Office Cash"
            required
          />
        </div>

        <div className="cb-field">
          <label>Account Type *</label>
          <select name="type" value={form.type} onChange={handleChange}>
            <option value="Cash">Cash</option>
            <option value="Bank">Bank</option>
          </select>
        </div>

        {form.type === "Bank" && (
          <>
            <div className="cb-field">
              <label>Bank Name</label>
              <input
                name="bankName"
                value={form.bankName}
                onChange={handleChange}
                placeholder="Bank name"
              />
            </div>

            <div className="cb-field">
              <label>Account Number</label>
              <input
                name="accountNumber"
                value={form.accountNumber}
                onChange={handleChange}
                placeholder="Account number"
              />
            </div>

            <div className="cb-field">
              <label>Branch</label>
              <input
                name="branch"
                value={form.branch}
                onChange={handleChange}
                placeholder="Branch name"
              />
            </div>
          </>
        )}

        <div className="cb-field">
          <label>Opening Balance *</label>
          <input
            type="number"
            min="0"
            step="0.01"
            name="openingBalance"
            value={form.openingBalance}
            onChange={handleChange}
            placeholder="0.00"
            required
          />
        </div>

        <div className="cb-field">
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
      </div>

      <div className="cb-form-actions">
        <button type="submit" className="cb-primary-btn">
          {initialData ? "Update Account" : "Save Account"}
        </button>

        <button
          type="button"
          className="cb-secondary-btn"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default CashBankForm;
