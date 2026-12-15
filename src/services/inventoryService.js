
const STORAGE_KEY = "tally_inventory";

export const getInventory = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

export const saveInventory = (items) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

export const addInventoryItem = (item) => {
  const items = getInventory();
  const updatedItems = [...items, item];
  saveInventory(updatedItems);
  return updatedItems;
};

export const updateInventoryItem = (updatedItem) => {
  const items = getInventory();

  const updatedItems = items.map((item) =>
    item.id === updatedItem.id ? updatedItem : item
  );

  saveInventory(updatedItems);
  return updatedItems;
};

export const deleteInventoryItem = (id) => {
  const items = getInventory();
  const updatedItems = items.filter((item) => item.id !== id);

  saveInventory(updatedItems);
  return updatedItems;
};
