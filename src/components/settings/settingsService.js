
const SETTINGS_KEY = "tally_app_settings";

const defaultSettings = {
  company: {
    name: "",
    address: "",
    phone: "",
    email: "",
    gstin: "",
  },

  financial: {
    startDate: "2026-04-01",
    endDate: "2027-03-31",
    currency: "INR",
    currencySymbol: "₹",
  },

  preferences: {
    dateFormat: "DD-MM-YYYY",
    theme: "Light",
    showNotifications: true,
  },
};

export function getSettings() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(SETTINGS_KEY) || "null"
    );

    if (!saved) return defaultSettings;

    return {
      company: { ...defaultSettings.company, ...saved.company },
      financial: { ...defaultSettings.financial, ...saved.financial },
      preferences: {
        ...defaultSettings.preferences,
        ...saved.preferences,
      },
    };
  } catch {
    return defaultSettings;
  }
}

export function saveSettings(settings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}
