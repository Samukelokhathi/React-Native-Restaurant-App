export const isEmailValid = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

export const isPhoneValid = (phone: string) =>
  phone.replace(/\D/g, "").length >= 10;

export const isCardValid = (cardNumber: string) =>
  /^\d{13,19}$/.test(cardNumber.replace(/\s/g, ""));

export const isExpiryValid = (expiry: string) => {
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) return false;

  const [month, year] = expiry.split("/").map(Number);
  const firstDayAfterExpiry = new Date(2000 + year, month, 1);
  return firstDayAfterExpiry > new Date();
};
