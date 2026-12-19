export const toSavedCard = (cardNumber: string, expiry: string) => ({
  last4: cardNumber.replace(/\s/g, "").slice(-4),
  expiry,
});
