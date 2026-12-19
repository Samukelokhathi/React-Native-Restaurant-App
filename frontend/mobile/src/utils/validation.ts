export const isEmailValid = (email: string) => /\S+@\S+\.\S+/.test(email);

export const isPhoneValid = (phone: string) => phone.replace(/\D/g, "").length >= 10;

export const isCardValid = (cardNumber: string) => /^\d{13,19}$/.test(cardNumber.replace(/\s/g, ""));

export const isExpiryValid = (expiry: string) => /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry);