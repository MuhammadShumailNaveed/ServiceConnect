export const formatPrice = (
  price: number | string | null | undefined,
): string => {
  const amount = Number(price ?? 0);

  if (!Number.isFinite(amount)) {
    return 'Rs. 0.00';
  }

  return `Rs. ${amount.toFixed(2)}`;
};