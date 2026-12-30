import Image from "next/image";
import { ViewTransition } from "react";
import { photoName, type ProductDetail } from "../types";

/** Phones swipe sideways between photos; larger screens show them side by side. */
export function ProductGallery({ product }: { product: ProductDetail }) {
  return (
    <ul
      tabIndex={0}
      aria-label="Product photos"
      className="flex snap-x snap-mandatory scroll-px-gutter gap-3 overflow-x-auto px-gutter pb-2 md:grid md:grid-cols-2 md:overflow-visible md:pb-0 lg:pr-0"
    >
      {product.images.map((image, index) => {
        const photo = (
          <Image
            src={image.url}
            alt={image.alt}
            fill
            preload={index === 0}
            fetchPriority={index === 0 ? "high" : "auto"}
            sizes="(min-width: 1024px) 31vw, (min-width: 768px) 47vw, 85vw"
            className="object-cover"
          />
        );
        return (
          <li
            key={image.url}
            className="relative aspect-3/4 w-[85%] shrink-0 snap-start overflow-hidden rounded-tag bg-white md:w-auto"
          >
            {index === 0 ? (
              <ViewTransition name={photoName(product.slug)} share="morph" default="none">
                {photo}
              </ViewTransition>
            ) : (
              photo
            )}
          </li>
        );
      })}
    </ul>
  );
}
