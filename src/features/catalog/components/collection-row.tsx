import Image from "next/image";
import Link from "next/link";
import { Stitch } from "@/components/ui/stitch";
import type { Collection } from "../types";

// Three widths, so the collections hang like cloths of different lengths.
const columns = ["col-span-2 md:col-span-5", "md:col-span-4", "md:col-span-3"];

export function CollectionRow({ collections }: { collections: Collection[] }) {
  if (collections.length === 0) return null;

  return (
    <section className="px-gutter py-section">
      <h2 className="pb-6 font-display text-heading">Collections</h2>
      <Stitch className="text-indigo" />
      <ul className="grid grid-cols-2 items-start gap-x-3 gap-y-10 md:grid-cols-12 md:gap-x-5">
        {collections.map((collection, index) => (
          <li key={collection.slug} className={columns[index % columns.length]}>
            <CollectionLink collection={collection} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function CollectionLink({ collection }: { collection: Collection }) {
  // Show the cloth up close: the last photo of the first product is its close-up.
  const cover = collection.products[0]?.images.at(-1);

  return (
    <Link href={`/collections/${collection.slug}`} className="group block">
      <div className="relative aspect-4/5 overflow-hidden bg-thread">
        {cover && (
          <Image
            src={cover.url}
            alt=""
            fill
            sizes="(min-width: 768px) 40vw, 92vw"
            className="object-cover object-bottom transition-transform duration-700 ease-cloth group-hover:scale-104"
          />
        )}
      </div>
      <h3 className="pt-4 font-display text-[clamp(1.5rem,3vw,2.5rem)] leading-tight decoration-marigold decoration-3 underline-offset-6 group-hover:underline">
        {collection.title}
      </h3>
      <p className="max-w-[36ch] pt-1 text-slate">{collection.description}</p>
    </Link>
  );
}
