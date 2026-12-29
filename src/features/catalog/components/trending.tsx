import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ProductSummary } from "../types";
import { ProductCard } from "./product-card";

/** One large product, then smaller ones around it, ending in a link to the shop. */
export function Trending({ products }: { products: ProductSummary[] }) {
  if (products.length === 0) return null;

  return (
    <section className="px-gutter pb-section">
      <h2 className="pb-8 font-display text-heading">Trending now</h2>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4 md:gap-x-5">
        {products.map((product, index) => (
          <li key={product.id} className={index === 0 ? "col-span-2 md:row-span-2" : ""}>
            <ProductCard product={product} heading="h3" featured={index === 0} />
          </li>
        ))}
        <li className="col-span-2">
          <Link
            href="/products"
            className="group flex h-full min-h-48 items-end justify-between gap-4 rounded-tag bg-indigo p-5 text-white transition-colors hover:bg-indigo-deep md:p-7"
          >
            <span className="max-w-[8ch] font-display text-heading">Shop everything</span>
            <ArrowRight
              aria-hidden
              size={36}
              className="shrink-0 text-marigold transition-transform duration-300 ease-cloth group-hover:translate-x-1.5"
            />
          </Link>
        </li>
      </ul>
    </section>
  );
}
