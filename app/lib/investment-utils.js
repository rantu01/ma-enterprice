/** Validate an investment amount: any non-zero finite number (positive or negative). */
export function validateInvestmentAmount(value) {
  if (value === null || value === undefined || String(value).trim() === "") {
    return "Amount is required.";
  }
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "Please enter a valid amount.";
  if (amount === 0) return "Amount cannot be 0.";
  return "";
}
