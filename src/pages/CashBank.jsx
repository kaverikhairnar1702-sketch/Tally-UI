
import { useEffect, useMemo, useState } from "react";

import CashBankForm from "../components/cashbank/CashBankForm";
import CashBankTable from "../components/cashbank/CashBankTable";
import CashBankTransactions from "../components/cashbank/CashBankTransactions";

import {
  getAccounts,
  saveAccounts,
  getTransactions,
  saveTransactions,
} from "../services/cashBankService";

import "./CashBank.css";

function CashBank() {
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingAccount, setEditingAccount] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    setAccounts(getAccounts());
    setTransactions(getTransactions());
  }, []);

  function updateAccounts(updatedAccounts) {
    setAccounts(updatedAccounts);
    saveAccounts(updatedAccounts);
  }

  function updateTransactions(updatedTransactions) {
    setTransactions(updatedTransactions);
    saveTransactions(updatedTransactions);
  }

  function handleAccountSubmit(data) {
    if (editingAccount) {
      const updated = accounts.map((account) =>
        account.id === editingAccount.id
          ? { ...data, id: account.id }
          : account
      );
      updateAccounts(updated);
    } else {
      const duplicate = accounts.some(
        (account) => account.name.toLowerCase() === data.name.toLowerCase()
      );

      if (duplicate) {
        alert("An account with this name already exists.");
        return;
      }

      updateAccounts([
        ...accounts,
        { ...data, id: crypto.randomUUID() },
      ]);
    }

    setShowForm(false);
    setEditingAccount(null);
  }

  function handleEdit(account) {
    setEditingAccount(account);
    setShowForm(true);
  }

  function handleDelete(id) {
    const hasTransactions = transactions.some(
      (transaction) => transaction.accountId === id
    );

    if (hasTransactions) {
      alert("This account has transactions. You cannot delete it until those transactions are removed.");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this account?")) {
      return;
    }

    updateAccounts(accounts.filter((account) => account.id !== id));
  }

  function handleAddTransaction(data) {
    const newTransaction = {
      ...data,
      id: crypto.randomUUID(),
    };

    updateTransactions([...transactions, newTransaction]);
  }

  const calculatedAccounts = useMemo(() => {
    return accounts.map((account) => {
      const accountTransactions = transactions.filter(
        (transaction) => transaction.accountId === account.id
      );

      const deposits = accountTransactions
        .filter((transaction) => transaction.type === "Deposit")
        .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

      const withdrawals = accountTransactions
        .filter((transaction) => transaction.type === "Withdrawal")
        .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

      return {
        ...account,
        currentBalance:
          Number(account.openingBalance) + deposits - withdrawals,
      };
    });
  }, [accounts, transactions]);

  const filteredAccounts = calculatedAccounts.filter((account) => {
    const matchesSearch =
      account.name.toLowerCase().includes(search.toLowerCase()) ||
      (account.bankName || "").toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || account.type === filter;

    return matchesSearch && matchesFilter;
  });

  const totalBalance = calculatedAccounts.reduce(
    (sum, account) => sum + account.currentBalance,
    0
  );

  const cashBalance = calculatedAccounts
    .filter((account) => account.type === "Cash")
    .reduce((sum, account) => sum + account.currentBalance, 0);

  const bankBalance = calculatedAccounts
    .filter((account) => account.type === "Bank")
    .reduce((sum, account) => sum + account.currentBalance, 0);

  function openNewAccountForm() {
    setEditingAccount(null);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingAccount(null);
  }

  return (
    <div className="cashbank-page">
      <div className="cb-page-header">
        <div>
          <h2>Cash & Bank Management</h2>
          <p>Manage cash accounts, bank accounts and transactions.</p>
        </div>

        <button className="cb-primary-btn" onClick={openNewAccountForm}>
          + Add Account
        </button>
      </div>

      <div className="cb-summary-grid">
        <div className="cb-summary-card">
          <span>Total Balance</span>
          <h2>₹{totalBalance.toLocaleString("en-IN")}</h2>
        </div>

        <div className="cb-summary-card">
          <span>Cash Balance</span>
          <h2>₹{cashBalance.toLocaleString("en-IN")}</h2>
        </div>

        <div className="cb-summary-card">
          <span>Bank Balance</span>
          <h2>₹{bankBalance.toLocaleString("en-IN")}</h2>
        </div>

        <div className="cb-summary-card">
          <span>Total Accounts</span>
          <h2>{accounts.length}</h2>
        </div>
      </div>

      {showForm && (
        <section className="cb-section">
          <h3>{editingAccount ? "Edit Account" : "Add New Account"}</h3>
          <CashBankForm
            key={editingAccount?.id || "new-account"}
            initialData={editingAccount}
            onSubmit={handleAccountSubmit}
            onCancel={closeForm}
          />
        </section>
      )}

      <section className="cb-section">
        <div className="cb-section-header">
          <div>
            <h3>Cash & Bank Accounts</h3>
            <p>View and manage your accounts.</p>
          </div>

          <div className="cb-filters">
            <input
              type="search"
              placeholder="Search account..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Accounts</option>
              <option value="Cash">Cash</option>
              <option value="Bank">Bank</option>
            </select>
          </div>
        </div>

        <CashBankTable
          accounts={filteredAccounts}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </section>

      <CashBankTransactions
        accounts={accounts}
        transactions={transactions}
        onAdd={handleAddTransaction}
      />
    </div>
  );
}

export default CashBank;
