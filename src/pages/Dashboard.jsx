
import {
  IndianRupee,
  ShoppingCart,
  TrendingUp,
  Wallet
} from "lucide-react";

import "./Dashboard.css";

const stats = [
  {
    title: "Total Sales",
    amount: "₹8,45,000",
    change: "+12.5%",
    icon: TrendingUp,
    color: "blue"
  },
  {
    title: "Total Purchase",
    amount: "₹3,20,000",
    change: "+8.2%",
    icon: ShoppingCart,
    color: "orange"
  },
  {
    title: "Receivables",
    amount: "₹2,15,000",
    change: "+5.4%",
    icon: IndianRupee,
    color: "green"
  },
  {
    title: "Payables",
    amount: "₹1,45,000",
    change: "-2.3%",
    icon: Wallet,
    color: "purple"
  }
];

export default function Dashboard() {
  return (
    <div className="dashboard">

      <div className="welcome-section">
        <div>
          <h2>Welcome back, Administrator!</h2>
          <p>Here's what's happening with your business today.</p>
        </div>

        <button className="primary-button">
          + Create Voucher
        </button>
      </div>

      <div className="stats-grid">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div className="stat-card" key={item.title}>
              <div className={`stat-icon ${item.color}`}>
                <Icon size={22} />
              </div>

              <p>{item.title}</p>
              <h2>{item.amount}</h2>

              <span>{item.change} from last month</span>
            </div>
          );
        })}
      </div>

      <div className="dashboard-bottom">
        <div className="dashboard-panel">
          <h3>Recent Transactions</h3>

          <table>
            <thead>
              <tr>
                <th>Transaction</th>
                <th>Type</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>ABC Traders</td>
                <td>Sales</td>
                <td>15 Dec 2026</td>
                <td>₹25,000</td>
                <td><span className="status paid">Paid</span></td>
              </tr>

              <tr>
                <td>XYZ Suppliers</td>
                <td>Purchase</td>
                <td>14 Dec 2026</td>
                <td>₹12,500</td>
                <td><span className="status pending">Pending</span></td>
              </tr>

              <tr>
                <td>Rohit Enterprises</td>
                <td>Receipt</td>
                <td>13 Dec 2026</td>
                <td>₹18,000</td>
                <td><span className="status paid">Paid</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="dashboard-panel quick-actions">
          <h3>Quick Actions</h3>
          <button>+ Sales Voucher</button>
          <button>+ Purchase Voucher</button>
          <button>+ Receipt Voucher</button>
          <button>+ Payment Voucher</button>
        </div>
      </div>

    </div>
  );
}
