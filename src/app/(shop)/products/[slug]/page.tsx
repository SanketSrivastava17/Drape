import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Stitch } from "@/components/ui/stitch";
import { WovenLabel } from "@/components/ui/woven-label";
import { PriceTag } from "@/features/catalog/components/price-tag";
import { ProductCard } from "@/features/catalog/components/product-card";
import { ProductGallery } from "@/features/catalog/components/product-gallery";
import { SizePicker } from "@/features/catalog/components/size-picker";
import { clearFilters, filtersHref } from "@/features/catalog/filters";
import { parseFilters } from "@/features/catalog/parse-filters";
import { getProduct, getProducts, getSimilarProducts } from "@/features/catalog/queries";

type Props = PageProps<"/products/[slug]">;

/** Lists every product, so each page is prepared during the build. */
export async function generateStaticParams() {
  return (await getProducts(parseFilters({}))).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  return { title: product?.name, description: product?.description };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();
  const similar = await getSimilarProducts(product);

  const { department, name: category } = product.category;
  const shop = { ...clearFilters(parseFilters({})), department };

  return (
    <>
      <div className="grid gap-8 pb-section lg:grid-cols-[1.7fr_1fr] lg:items-start lg:pt-8">
        <div className="min-w-0 pt-4 lg:pt-0">
          <ProductGallery product={product} />
        </div>
        <div className="grid gap-6 px-gutter lg:sticky lg:top-28 lg:pl-0">
          <div className="grid gap-2">
            <nav aria-label="Breadcrumb" className="text-sm text-slate">
              <Link href={filtersHref("/products", shop)} className="underline underline-offset-4">
                {department === "women" ? "Women" : "Men"}
              </Link>
              {" / "}
              <Link
                href={filtersHref("/products", { ...shop, category: [category] })}
                className="underline underline-offset-4"
              >
                {category}
              </Link>
            </nav>
            <p className="text-slate">{product.brand}</p>
            <h1 className="font-display text-heading">{product.name}</h1>
            <PriceTag price={product.price} mrp={product.mrp} className="text-title" />
          </div>
          <Stitch className="text-indigo" />
          <SizePicker key={product.slug} variants={product.variants} />
          <Stitch className="text-thread" />
          <p className="max-w-[52ch] text-lg">{product.description}</p>
          <dl className="flex flex-wrap gap-3">
            {[
              ["Fabric", product.fabric],
              ["Colour", product.colour],
            ].map(([term, value]) => (
              <WovenLabel key={term} className="bg-white!">
                <dt className="text-sm text-slate">{term}</dt>
                <dd className="font-semibold">{value}</dd>
              </WovenLabel>
            ))}
          </dl>
        </div>
      </div>
      <section className="px-gutter pb-section">
        <h2 className="pb-8 font-display text-heading">You may also like</h2>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4 md:gap-x-5">
          {similar.map((item) => (
            <li key={item.id}>
              <ProductCard product={item} heading="h3" />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
