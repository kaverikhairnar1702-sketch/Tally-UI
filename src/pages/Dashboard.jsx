
import { useState } from "react";
import {
  TrendingUp,
  ShoppingCart,
  Wallet,
  CreditCard,
  CalendarDays,
  FileText,
  MoreHorizontal,
  TrendingDown,
  ArrowDownRight,
  ArrowUpRight,
  Landmark,
  Plus,
} from "lucide-react";

import "./Dashboard.css";

const stats = [
  {
    title: "Total Sales",
    amount: "₹2,45,800",
    change: "+12.5%",
    trend: "up",
    icon: TrendingUp,
    color: "blue",
  },
  {
    title: "Total Purchase",
    amount: "₹1,28,500",
    change: "+8.2%",
    trend: "up",
    icon: ShoppingCart,
    color: "purple",
  },
  {
    title: "Receivables",
    amount: "₹86,400",
    change: "12 pending",
    trend: "up",
    icon: Wallet,
    color: "orange",
  },
  {
    title: "Payables",
    amount: "₹42,600",
    change: "8 pending",
    trend: "down",
    icon: CreditCard,
    color: "green",
  },
];

const transactions = [
  {
    id: "SAL-001",
    party: "Rahul Traders",
    type: "Sales",
    date: "17 Dec 2026",
    amount: 18500,
    status: "Paid",
  },
  {
    id: "PUR-002",
    party: "Shree Suppliers",
    type: "Purchase",
    date: "16 Dec 2026",
    amount: 12500,
    status: "Pending",
  },
  {
    id: "REC-003",
    party: "Amit Enterprises",
    type: "Receipt",
    date: "15 Dec 2026",
    amount: 8500,
    status: "Paid",
  },
  {
    id: "PAY-004",
    party: "Global Distributors",
    type: "Payment",
    date: "14 Dec 2026",
    amount: 6200,
    status: "Paid",
  },
  {
    id: "SAL-005",
    party: "Patil Agencies",
    type: "Sales",
    date: "13 Dec 2026",
    amount: 22000,
    status: "Pending",
  },
];

const monthlyData = [
  { month: "Jul", income: 45, expense: 28 },
  { month: "Aug", income: 65, expense: 35 },
  { month: "Sep", income: 52, expense: 30 },
  { month: "Oct", income: 78, expense: 42 },
  { month: "Nov", income: 62, expense: 38 },
  { month: "Dec", income: 90, expense: 48 },
];

function Dashboard() {
  const [period, setPeriod] = useState("This Month");

  const maxValue = 100;

  const quickActions = [
    { title: "Sales Voucher", icon: TrendingUp, color: "blue" },
    { title: "Purchase Voucher", icon: ShoppingCart, color: "purple" },
    { title: "Receipt", icon: ArrowDownRight, color: "green" },
    { title: "Payment", icon: ArrowUpRight, color: "orange" },
  ];

  return (
    <div className="tally-dashboard">

      {/* Dashboard Header */}
      <div className="dashboard-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's your business overview.</p>
        </div>

        <div className="dashboard-heading-actions">
          <button className="dashboard-date-btn" type="button">
            <CalendarDays size={17} />
            {period}
          </button>

          <button
            className="dashboard-export-btn"
            type="button"
            onClick={() => window.print()}
          >
            <FileText size={17} />
            Print
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="dashboard-stats">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div className="dashboard-stat-card" key={index}>
              <div className="stat-top">
                <div className={`stat-icon ${item.color}`}>
                  <Icon size={21} />
                </div>

                <MoreHorizontal size={20} className="stat-more" />
              </div>

              <p className="stat-title">{item.title}</p>
              <h2>{item.amount}</h2>

              <div className="stat-bottom">
                <span className={`stat-change ${item.trend}`}>
                  {item.trend === "up" ? (
                    <TrendingUp size={14} />
                  ) : (
                    <TrendingDown size={14} />
                  )}
                  {item.change}
                </span>

                <span className="stat-period">vs last period</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart and Cash Bank */}
      <div className="dashboard-middle">

        {/* Financial Performance */}
        <div className="dashboard-panel performance-panel">
          <div className="panel-heading">
            <div>
              <h3>Financial Performance</h3>
              <p>Income vs Expenses overview</p>
            </div>

            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="dashboard-select"
            >
              <option>This Month</option>
              <option>Last 6 Months</option>
              <option>This Year</option>
            </select>
          </div>

          <div className="chart-legend">
            <span>
              <i className="legend-income"></i> Income
            </span>

            <span>
              <i className="legend-expense"></i> Expenses
            </span>
          </div>

          <div className="dashboard-chart">
            <div className="chart-grid">
              {[100, 75, 50, 25, 0].map((value) => (
                <div className="chart-row" key={value}>
                  <span>{value}k</span>
                  <div className="chart-line"></div>
                </div>
              ))}
            </div>

            <div className="chart-bars">
              {monthlyData.map((item) => (
                <div className="chart-group" key={item.month}>
                  <div className="bars">
                    <div
                      className="bar income-bar"
                      style={{
                        height: `${(item.income / maxValue) * 100}%`,
                      }}
                      title={`Income: ₹${item.income}k`}
                    ></div>

                    <div
                      className="bar expense-bar"
                      style={{
                        height: `${(item.expense / maxValue) * 100}%`,
                      }}
                      title={`Expenses: ₹${item.expense}k`}
                    ></div>
                  </div>

                  <span>{item.month}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cash and Bank */}
        <div className="dashboard-panel cash-panel">
          <div className="panel-heading">
            <div>
              <h3>Cash & Bank</h3>
              <p>Available balance</p>
            </div>

            <Landmark size={21} />
          </div>

          <div className="cash-total">
            <span>Total Balance</span>
            <h2>₹1,85,600</h2>
          </div>

          <div className="cash-account">
            <div className="cash-account-icon blue">
              <Wallet size={19} />
            </div>

            <div>
              <strong>Cash in Hand</strong>
              <span>Cash Account</span>
            </div>

            <b>₹45,600</b>
          </div>

          <div className="cash-account">
            <div className="cash-account-icon purple">
              <Landmark size={19} />
            </div>

            <div>
              <strong>Bank Account</strong>
              <span>Current Account</span>
            </div>

            <b>₹1,40,000</b>
          </div>

          <button className="cash-details-btn" type="button">
            View Account Details <ArrowUpRight size={15} />
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="dashboard-panel quick-panel">
        <div className="panel-heading">
          <div>
            <h3>Quick Actions</h3>
            <p>Frequently used accounting operations</p>
          </div>
        </div>

        <div className="quick-actions">
          {quickActions.map((action, index) => {
            const Icon = action.icon;

            return (
              <button
                className="quick-action-btn"
                key={index}
                type="button"
              >
                <span className={`quick-action-icon ${action.color}`}>
                  <Icon size={21} />
                </span>

                <span>{action.title}</span>

                <Plus size={16} className="quick-plus" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="dashboard-panel recent-panel">
        <div className="panel-heading">
          <div>
            <h3>Recent Transactions</h3>
            <p>Latest accounting activities</p>
          </div>

          <button className="view-all-btn" type="button">
            View All <ArrowUpRight size={15} />
          </button>
        </div>

        <div className="transaction-table-wrapper">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Voucher No.</th>
                <th>Party Name</th>
                <th>Type</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td className="voucher-id">{transaction.id}</td>
                  <td>{transaction.party}</td>

                  <td>
                    <span
                      className={`voucher-type ${transaction.type.toLowerCase()}`}
                    >
                      {transaction.type}
                    </span>
                  </td>

                  <td>{transaction.date}</td>

                  <td className="transaction-amount">
                    ₹{transaction.amount.toLocaleString("en-IN")}
                  </td>

                  <td>
                    <span
                      className={`transaction-status ${transaction.status.toLowerCase()}`}
                    >
                      {transaction.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dashboard Footer */}
      <div className="dashboard-footer">
        <span>© 2026 Tally UI. All rights reserved.</span>
        <span>Accounting Dashboard</span>
      </div>

    </div>
  );
}

export default Dashboard;
