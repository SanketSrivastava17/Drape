import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import { getCollection, getCollections } from "@/features/catalog/queries";

type Props = PageProps<"/collections/[slug]">;

/** Lists the collections, so their pages are prepared in advance. */
export async function generateStaticParams() {
  return (await getCollections()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const collection = await getCollection((await params).slug);
  return { title: collection?.title, description: collection?.description };
}

export default async function CollectionPage({ params }: Props) {
  const collection = await getCollection((await params).slug);
  if (!collection) notFound();

  return (
    <>
      <div className="mb-10 bg-indigo px-gutter py-14 text-white md:mb-14 md:py-20">
        <h1 className="font-display text-display">{collection.title}</h1>
        <p className="max-w-[44ch] pt-5 text-lg">{collection.description}</p>
      </div>
      <ProductGrid products={collection.products} className="px-gutter pb-section" />
    </>
  );
}
