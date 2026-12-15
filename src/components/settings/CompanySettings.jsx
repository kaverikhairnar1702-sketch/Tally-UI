
function CompanySettings({ data, onChange }) {
  function handleChange(e) {
    onChange({
      ...data,
      [e.target.name]: e.target.value,
    });
  }

  return (
    <section className="settings-card">
      <div className="settings-card-heading">
        <h3>Company Profile</h3>
        <p>Manage your business information.</p>
      </div>

      <div className="settings-form-grid">
        <div className="settings-field">
          <label>Company Name *</label>
          <input
            name="name"
            value={data.name}
            onChange={handleChange}
            placeholder="Enter company name"
          />
        </div>

        <div className="settings-field">
          <label>Phone Number</label>
          <input
            name="phone"
            value={data.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
          />
        </div>

        <div className="settings-field">
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={data.email}
            onChange={handleChange}
            placeholder="company@example.com"
          />
        </div>

        <div className="settings-field">
          <label>GSTIN</label>
          <input
            name="gstin"
            value={data.gstin}
            onChange={handleChange}
            placeholder="Enter GSTIN"
            maxLength={15}
          />
        </div>

        <div className="settings-field full-width">
          <label>Company Address</label>
          <textarea
            name="address"
            value={data.address}
            onChange={handleChange}
            placeholder="Enter complete company address"
            rows={3}
          />
        </div>
      </div>
    </section>
  );
}

export default CompanySettings;
