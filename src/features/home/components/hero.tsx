import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { buttonStyles } from "@/components/ui/button";
import { StitchFrame } from "@/components/ui/stitch-frame";
import { WovenLabel } from "@/components/ui/woven-label";
import { photoName, type ProductSummary } from "@/features/catalog/types";
import { formatPrice } from "@/lib/price";

export function Hero({ product }: { product?: ProductSummary }) {
  const photo = product?.images[0];

  return (
    <section className="grid gap-10 bg-indigo px-gutter pt-10 pb-14 text-white md:grid-cols-[1fr_auto] md:items-end md:gap-gutter md:py-12">
      <div className="grid gap-6 md:gap-8 md:pb-6">
        <h1 className="max-w-[9ch] font-display text-display">See it on you first.</h1>
        <p className="max-w-[38ch] text-lg">
          Handpicked pieces from the loom, the studio and the everyday drawer.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/products?department=women"
            className={buttonStyles({ variant: "accent" })}
          >
            Shop women
          </Link>
          <Link href="/products?department=men" className={buttonStyles({ variant: "accent" })}>
            Shop men
          </Link>
        </div>
      </div>
      {product && photo && (
        <figure className="relative md:w-[40vw] lg:w-auto">
          <div className="relative aspect-3/4 w-full rounded-tag bg-cloth p-4 lg:h-[calc(100dvh-11.5rem)] lg:max-h-200 lg:min-h-130 lg:w-auto">
            <div className="relative size-full overflow-hidden">
              <ViewTransition name={photoName(product.slug)} share="morph" default="none">
                <Image
                  src={photo.url}
                  alt={photo.alt}
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 768px) 40vw, 85vw"
                  className="object-cover"
                />
              </ViewTransition>
            </div>
            <StitchFrame />
          </div>
          <figcaption className="absolute -bottom-5 left-3 md:-left-6 md:bottom-10">
            <WovenLabel>
              <span className="block font-semibold">{product.name}</span>
              <span>{formatPrice(product.price)}</span>
            </WovenLabel>
          </figcaption>
          <Link
            href={`/products/${product.slug}`}
            prefetch={true}
            aria-label={`View ${product.name}`}
            className="absolute inset-0 rounded-tag"
          />
        </figure>
      )}
    </section>
  );
}
