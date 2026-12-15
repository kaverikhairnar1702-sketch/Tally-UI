
const STORAGE_KEY = "tally_parties";

export const getParties = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

export const saveParties = (parties) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(parties));
};
