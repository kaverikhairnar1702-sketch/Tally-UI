
const STORAGE_KEY = "tally_ledgers";

export const getLedgers = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

export const saveLedgers = (ledgers) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ledgers));
};

export const addLedger = (ledger) => {
  const ledgers = getLedgers();
  const updated = [...ledgers, ledger];

  saveLedgers(updated);
  return updated;
};

export const updateLedger = (id, updatedLedger) => {
  const updated = getLedgers().map((ledger) =>
    ledger.id === id
      ? { ...ledger, ...updatedLedger }
      : ledger
  );

  saveLedgers(updated);
  return updated;
};

export const deleteLedger = (id) => {
  const updated = getLedgers().filter(
    (ledger) => ledger.id !== id
  );

  saveLedgers(updated);
  return updated;
};
