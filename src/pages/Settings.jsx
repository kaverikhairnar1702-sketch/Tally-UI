
import { useState } from "react";

import CompanySettings from "../components/settings/CompanySettings";
import FinancialSettings from "../components/settings/FinancialSettings";
import PreferenceSettings from "../components/settings/PreferenceSettings";

import { getSettings, saveSettings } from "../services/settingsService";

import "./Settings.css";

function Settings() {
  const [settings, setSettings] = useState(getSettings);
  const [message, setMessage] = useState("");

  function updateSection(section, data) {
    setSettings((previous) => ({
      ...previous,
      [section]: data,
    }));

    setMessage("");
  }

  function handleSave() {
    if (!settings.company.name.trim()) {
      alert("Please enter the company name.");
      return;
    }

    if (
      !settings.financial.startDate ||
      !settings.financial.endDate ||
      settings.financial.endDate < settings.financial.startDate
    ) {
      alert("Please enter a valid financial year date range.");
      return;
    }

    saveSettings(settings);
    setMessage("Settings saved successfully.");
  }

  function handleReset() {
    if (!window.confirm("Reset all settings to their default values?")) {
      return;
    }

    localStorage.removeItem("tally_app_settings");
    setSettings(getSettings());
    setMessage("Settings reset to defaults.");
  }

  return (
    <div className="settings-page">
      <div className="settings-page-header">
        <div>
          <h2>Application Settings</h2>
          <p>Manage your company and application configuration.</p>
        </div>

        <div className="settings-header-actions">
          <button className="settings-reset-btn" onClick={handleReset}>
            Reset
          </button>

          <button className="settings-save-btn" onClick={handleSave}>
            Save Settings
          </button>
        </div>
      </div>

      {message && (
        <div className="settings-success-message">
          {message}
        </div>
      )}

      <CompanySettings
        data={settings.company}
        onChange={(data) => updateSection("company", data)}
      />

      <FinancialSettings
        data={settings.financial}
        onChange={(data) => updateSection("financial", data)}
      />

      <PreferenceSettings
        data={settings.preferences}
        onChange={(data) => updateSection("preferences", data)}
      />

      <div className="settings-footer">
        <p>Changes are stored locally in this browser.</p>
      </div>
    </div>
  );
}

export default Settings;
