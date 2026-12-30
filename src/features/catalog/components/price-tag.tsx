import { discountPercent, formatPrice } from "@/lib/price";

/** Selling price, then the original price and discount if there is one. */
export function PriceTag({ price, mrp, className = "" }: { price: number; mrp: number; className?: string }) {
  const discount = discountPercent(price, mrp);

  return (
    <p className={`flex flex-wrap items-baseline gap-x-2 ${className}`}>
      <span className="font-semibold">{formatPrice(price)}</span>
      {discount > 0 && (
        <>
          <s className="text-sm text-slate">
            <span className="sr-only">Original price </span>
            {formatPrice(mrp)}
          </s>
          <span className="text-sm">{discount}% off</span>
        </>
      )}
    </p>
  );
}
