
import { useLocation } from "react-router-dom";
import { Search, Bell, UserCircle, CalendarDays } from "lucide-react";
import "./Header.css";

const pageNames = {
  "/": "Dashboard",
  "/vouchers": "Voucher Management",
  "/ledgers": "Ledger Management",
  "/parties": "Party Management",
  "/inventory": "Inventory Management",
  "/cash-bank": "Cash & Bank",
  "/reports": "Reports",
  "/statements": "Statements",
  "/settings": "Settings"
};

export default function Header() {
  const location = useLocation();
  const pageTitle = pageNames[location.pathname] || "Tally UI";

  return (
    <header className="app-header">
      <div className="header-left">
        <div>
          <div className="header-breadcrumb">ACCOUNTING / WORKSPACE</div>
          <h1>{pageTitle}</h1>
        </div>
      </div>

      <div className="header-right">
        <div className="header-date">
          <CalendarDays size={16} />
          <span>Financial Year 2026–27</span>
        </div>

        <button
          className="header-icon-button"
          title="Search"
          onClick={() => document.getElementById("global-search")?.focus()}
        >
          <Search size={19} />
        </button>

        <button className="header-icon-button" title="Notifications">
          <Bell size={19} />
          <span className="notification-dot"></span>
        </button>

        <div className="header-profile">
          <div className="profile-avatar">
            <UserCircle size={22} />
          </div>
          <div className="profile-info">
            <strong>Administrator</strong>
            <span>Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}
