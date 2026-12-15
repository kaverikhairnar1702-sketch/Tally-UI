
function PreferenceSettings({ data, onChange }) {
  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    onChange({
      ...data,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  return (
    <section className="settings-card">
      <div className="settings-card-heading">
        <h3>Application Preferences</h3>
        <p>Customise how the application displays information.</p>
      </div>

      <div className="settings-form-grid">
        <div className="settings-field">
          <label>Date Format</label>
          <select
            name="dateFormat"
            value={data.dateFormat}
            onChange={handleChange}
          >
            <option value="DD-MM-YYYY">DD-MM-YYYY</option>
            <option value="MM-DD-YYYY">MM-DD-YYYY</option>
            <option value="YYYY-MM-DD">YYYY-MM-DD</option>
          </select>
        </div>

        <div className="settings-field">
          <label>Application Theme</label>
          <select
            name="theme"
            value={data.theme}
            onChange={handleChange}
          >
            <option value="Light">Light</option>
            <option value="Dark">Dark (preference only)</option>
          </select>
        </div>

        <div className="settings-field settings-checkbox-field">
          <label>
            <input
              type="checkbox"
              name="showNotifications"
              checked={data.showNotifications}
              onChange={handleChange}
            />
            Enable notifications preference
          </label>
        </div>
      </div>
    </section>
  );
}

export default PreferenceSettings;
