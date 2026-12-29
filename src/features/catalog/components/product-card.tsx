import Image from "next/image";
import { Card } from "@/components/ui/card";
import { discountPercent, formatPrice } from "@/lib/price";
import type { ProductSummary } from "../types";

type ProductCardProps = {
  product: ProductSummary;
  /** Use h3 when the card sits under a section heading. */
  heading?: "h2" | "h3";
  /** The large card in a feature layout. */
  featured?: boolean;
};

export function ProductCard({ product, heading: Heading = "h2", featured }: ProductCardProps) {
  const [main, closeUp] = product.images;
  const discount = discountPercent(product.price, product.mrp);
  // Tells the browser how wide the photo will be, so it downloads the right size.
  const sizes = featured
    ? "(min-width: 768px) 48vw, 92vw"
    : "(min-width: 1024px) 23vw, (min-width: 768px) 31vw, 46vw";

  return (
    <Card
      stretch={featured}
      media={<Image src={main.url} alt={main.alt} fill sizes={sizes} className="object-cover" />}
      hoverMedia={
        closeUp && <Image src={closeUp.url} alt="" fill sizes={sizes} className="object-cover" />
      }
    >
      <p className="text-sm text-slate">{product.brand}</p>
      <Heading className="font-semibold">{product.name}</Heading>
      <p className="flex flex-wrap items-baseline gap-x-2">
        <span className="font-semibold">{formatPrice(product.price)}</span>
        {discount > 0 && (
          <>
            <s className="text-sm text-slate">
              <span className="sr-only">Original price </span>
              {formatPrice(product.mrp)}
            </s>
            <span className="text-sm">{discount}% off</span>
          </>
        )}
      </p>
    </Card>
  );
}
