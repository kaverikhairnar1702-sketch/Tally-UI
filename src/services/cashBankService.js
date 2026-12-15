
const ACCOUNT_KEY = "tally_cash_bank_accounts";
const TRANSACTION_KEY = "tally_cash_bank_transactions";

export function getAccounts() {
  return JSON.parse(localStorage.getItem(ACCOUNT_KEY) || "[]");
}

export function saveAccounts(accounts) {
  localStorage.setItem(ACCOUNT_KEY, JSON.stringify(accounts));
}

export function getTransactions() {
  return JSON.parse(localStorage.getItem(TRANSACTION_KEY) || "[]");
}

export function saveTransactions(transactions) {
  localStorage.setItem(TRANSACTION_KEY, JSON.stringify(transactions));
}
