
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Receipt,
  BookOpen,
  Package,
  BarChart3,
  Users,
  Wallet,
  FileText,
  Settings,
} from "lucide-react";

import "./Sidebar.css";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Vouchers", path: "/vouchers", icon: Receipt },
  { name: "Ledgers", path: "/ledgers", icon: BookOpen },
  { name: "Inventory", path: "/inventory", icon: Package },
  { name: "Reports", path: "/reports", icon: BarChart3 },
  { name: "Parties", path: "/parties", icon: Users },
  { name: "Cash & Bank", path: "/cash-bank", icon: Wallet },
  { name: "Statements", path: "/statements", icon: FileText },
  { name: "Settings", path: "/settings", icon: Settings },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h2>TALLY UI</h2>
        <span>Business Management</span>
      </div>

      <nav className="sidebar-nav">
        <p className="sidebar-heading">MAIN MENU</p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <p> Tally UI</p>
        <small>Management System</small>
      </div>
    </aside>
  );
}

export default Sidebar;
