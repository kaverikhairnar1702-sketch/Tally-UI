import { api } from "./api";
export const getLedgers = () =>
  api("/api/ledgers");
export const getLedgerSummary = () =>
api("/api/ledgers/summary");
export const addLedger = (ledger) =>
api("/api/ledgers", {
 method: "POST",
 body: ledger,
  });

// Update ledger
export const updateLedger = (id, ledger) =>
  api(`/api/ledgers/${id}`, {
    method: "PUT",
    body: ledger,
  });

// Delete ledger
export const deleteLedger = (id) =>
  api(`/api/ledgers/${id}`, {
    method: "DELETE",
  });
