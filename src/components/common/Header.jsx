
import {
  Search,
  Bell,
  UserCircle,
  CalendarDays,
  Sun,
  Moon,
} from "lucide-react";
import { useLocation } from "react-router-dom";
import "./Header.css";

const pageNames = {
  "/": "Dashboard",
  "/vouchers": "Vouchers",
  "/ledgers": "Ledgers",
  "/parties": "Parties",
  "/inventory": "Inventory",
  "/cash-bank": "Cash & Bank",
  "/reports": "Reports",
  "/statements": "Statements",
  "/settings": "Settings",
};

function Header({ darkMode, onToggleTheme }) {
  const location = useLocation();
  const pageTitle = pageNames[location.pathname] || "Dashboard";

  return (
    <header className="app-header">
      <div className="header-left">
        <div className="header-breadcrumb">TALLY PRIME / {pageTitle.toUpperCase()}</div>
        <h1>{pageTitle}</h1>
      </div>

      <div className="header-right">
        <div className="header-date">
          <CalendarDays size={15} />
          <span>Financial Year 2026–27</span>
        </div>

        <button className="header-icon-button" title="Search" type="button">
          <Search size={18} />
        </button>

        <button
          className="header-icon-button"
          title="Notifications"
          type="button"
        >
          <Bell size={18} />
          <span className="notification-dot" />
        </button>

        <button
          className="header-icon-button theme-toggle"
          onClick={onToggleTheme}
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          type="button"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div className="header-profile">
          <div className="profile-avatar">
            <UserCircle size={21} />
          </div>

          <div className="profile-info">
            <strong>Admin</strong>
            <span>Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
