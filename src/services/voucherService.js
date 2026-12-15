
const STORAGE_KEY = "tally_vouchers";

export const getVouchers = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

export const saveVouchers = (vouchers) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(vouchers));
};

export const addVoucher = (voucher) => {
  const vouchers = getVouchers();
  const updated = [voucher, ...vouchers];

  saveVouchers(updated);
  return updated;
};

export const updateVoucher = (id, updatedVoucher) => {
  const vouchers = getVouchers();

  const updated = vouchers.map((voucher) =>
    voucher.id === id
      ? { ...voucher, ...updatedVoucher }
      : voucher
  );

  saveVouchers(updated);
  return updated;
};

export const deleteVoucher = (id) => {
  const updated = getVouchers().filter(
    (voucher) => voucher.id !== id
  );

  saveVouchers(updated);
  return updated;
};
