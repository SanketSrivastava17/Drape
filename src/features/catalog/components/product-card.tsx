import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { Card } from "@/components/ui/card";
import { photoName, type ProductSummary } from "../types";
import { PriceTag } from "./price-tag";

type ProductCardProps = {
  product: ProductSummary;
  /** Use h3 when the card sits under a section heading. */
  heading?: "h2" | "h3";
  /** The large card in a feature layout. */
  featured?: boolean;
};

export function ProductCard({ product, heading: Heading = "h2", featured }: ProductCardProps) {
  const [main, closeUp] = product.images;
  // Tells the browser how wide the photo will be, so it downloads the right size.
  const sizes = featured
    ? "(min-width: 768px) 48vw, 92vw"
    : "(min-width: 1024px) 23vw, (min-width: 768px) 31vw, 46vw";

  return (
    <Card
      stretch={featured}
      media={
        <ViewTransition name={photoName(product.slug)} share="morph" default="none">
          <Image src={main.url} alt={main.alt} fill sizes={sizes} className="object-cover" />
        </ViewTransition>
      }
      hoverMedia={
        closeUp && <Image src={closeUp.url} alt="" fill sizes={sizes} className="object-cover" />
      }
    >
      <p className="text-sm text-slate">{product.brand}</p>
      <Heading className="font-semibold">
        {/* after:absolute after:inset-0 stretches this one link over the whole card. */}
        <Link href={`/products/${product.slug}`} prefetch={true} className="after:absolute after:inset-0">
          {product.name}
        </Link>
      </Heading>
      <PriceTag price={product.price} mrp={product.mrp} />
    </Card>
  );
}
