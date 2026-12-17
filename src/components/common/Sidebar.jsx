
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Receipt,
  BookOpen,
  Users,
  Package,
  Wallet,
  BarChart3,
  FileText,
  Settings,
  Building2,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { useState } from "react";
import "./Sidebar.css";

const menuGroups = [
  {
    title: "OVERVIEW",
    items: [
      { name: "Dashboard", path: "/", icon: LayoutDashboard }
    ]
  },
  {
    title: "ACCOUNTING",
    items: [
      { name: "Vouchers", path: "/vouchers", icon: Receipt },
      { name: "Ledgers", path: "/ledgers", icon: BookOpen },
      { name: "Parties", path: "/parties", icon: Users },
      { name: "Cash & Bank", path: "/cash-bank", icon: Wallet }
    ]
  },
  {
    title: "INVENTORY",
    items: [
      { name: "Inventory", path: "/inventory", icon: Package }
    ]
  },
  {
    title: "REPORTS",
    items: [
      { name: "Reports", path: "/reports", icon: BarChart3 },
      { name: "Statements", path: "/statements", icon: FileText }
    ]
  },
  {
    title: "SYSTEM",
    items: [
      { name: "Settings", path: "/settings", icon: Settings }
    ]
  }
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`app-sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Building2 size={23} />
        </div>

        {!collapsed && (
          <div className="brand-info">
            <h2>TALLY UI</h2>
            <span>Business Accounting</span>
          </div>
        )}
      </div>

      <div className="sidebar-company">
        {!collapsed && (
          <>
            <span className="company-label">CURRENT COMPANY</span>
            <strong>My Company</strong>
            <span className="company-status">● Financial year 2026–27</span>
          </>
        )}
      </div>

      <nav className="sidebar-navigation">
        {menuGroups.map((group) => (
          <div className="sidebar-group" key={group.title}>
            {!collapsed && (
              <div className="sidebar-group-title">{group.title}</div>
            )}

            {group.items.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  title={collapsed ? item.name : ""}
                  className={({ isActive }) =>
                    `sidebar-link ${isActive ? "active" : ""}`
                  }
                >
                  <Icon size={19} strokeWidth={1.9} />
                  {!collapsed && <span>{item.name}</span>}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      <button
        className="sidebar-toggle"
        onClick={() => setCollapsed(!collapsed)}
        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        {!collapsed && <span>Collapse menu</span>}
      </button>
    </aside>
  );
}
