import { isCardValid, isExpiryValid } from "./validation";

// only the last 4 digits and expiry are kept, never the full number
export const toSavedCard = (cardNumber: string, expiry: string) => ({
  last4: cardNumber.replace(/\s/g, "").slice(-4),
  expiry,
});

// "4111111111111111" becomes "4111 1111 1111 1111"
export const formatCardNumber = (value: string) =>
  value
    .replace(/\D/g, "")
    .slice(0, 19)
    .replace(/(\d{4})(?=\d)/g, "$1 ");

// "1229" becomes "12/29"
export const formatExpiry = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  return digits.length > 2
    ? `${digits.slice(0, 2)}/${digits.slice(2)}`
    : digits;
};

export const getCardError = (cardNumber: string, expiry: string) => {
  if (!isCardValid(cardNumber)) return "Enter a valid card number";
  if (!isExpiryValid(expiry))
    return "Enter an expiry date (MM/YY) that has not passed";
  return null;
};
