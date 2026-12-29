const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** 249900 paise becomes "₹2,499". */
export function formatPrice(paise: number) {
  return rupees.format(paise / 100);
}

/** Whole-number discount, rounded down so we never overstate it. */
export function discountPercent(price: number, mrp: number) {
  return Math.floor(((mrp - price) / mrp) * 100);
}
