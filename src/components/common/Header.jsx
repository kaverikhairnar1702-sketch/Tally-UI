
import {
  Search,
  Bell,
  CalendarDays,
  Menu
} from "lucide-react";

import "./Header.css";

export default function Header() {
  return (
    <header className="top-header">
      <div className="header-left">
        <button className="icon-button">
          <Menu size={20} />
        </button>

        <div>
          <h3>Accounting Overview</h3>
          <p>Manage your business finances</p>
        </div>
      </div>

      <div className="header-right">
        <div className="header-search">
          <Search size={17} />
          <input placeholder="Search anything..." />
          <span>⌘ K</span>
        </div>

        <button className="icon-button">
          <CalendarDays size={19} />
        </button>

        <button className="icon-button notification">
          <Bell size={19} />
          <span></span>
        </button>
      </div>
    </header>
  );
}
