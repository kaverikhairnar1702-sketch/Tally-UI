
function FinancialSettings({ data, onChange }) {
  function handleChange(e) {
    const { name, value } = e.target;

    const updated = { ...data, [name]: value };

    if (name === "currency") {
      const symbols = {
        INR: "₹",
        USD: "$",
        EUR: "€",
        GBP: "£",
      };

      updated.currencySymbol = symbols[value];
    }

    onChange(updated);
  }

  return (
    <section className="settings-card">
      <div className="settings-card-heading">
        <h3>Financial Settings</h3>
        <p>Configure financial year and currency.</p>
      </div>

      <div className="settings-form-grid">
        <div className="settings-field">
          <label>Financial Year Start</label>
          <input
            type="date"
            name="startDate"
            value={data.startDate}
            onChange={handleChange}
          />
        </div>

        <div className="settings-field">
          <label>Financial Year End</label>
          <input
            type="date"
            name="endDate"
            min={data.startDate}
            value={data.endDate}
            onChange={handleChange}
          />
        </div>

        <div className="settings-field">
          <label>Currency</label>
          <select
            name="currency"
            value={data.currency}
            onChange={handleChange}
          >
            <option value="INR">Indian Rupee (INR)</option>
            <option value="USD">US Dollar (USD)</option>
            <option value="EUR">Euro (EUR)</option>
            <option value="GBP">British Pound (GBP)</option>
          </select>
        </div>

        <div className="settings-field">
          <label>Currency Symbol</label>
          <input
            value={data.currencySymbol}
            readOnly
          />
        </div>
      </div>
    </section>
  );
}

export default FinancialSettings;
