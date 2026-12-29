import { CollectionRow } from "@/features/catalog/components/collection-row";
import { Trending } from "@/features/catalog/components/trending";
import { getCollections, getTrendingProducts } from "@/features/catalog/queries";
import { Hero } from "@/features/home/components/hero";
import { TryOnBand } from "@/features/home/components/try-on-band";

// The product in the hero. If it stops trending, the first trending product is used.
const heroSlug = "marigold-embroidered-kaftan";

export default async function HomePage() {
  // Ask both questions at the same time instead of one after the other.
  const [trending, collections] = await Promise.all([getTrendingProducts(), getCollections()]);
  const heroProduct = trending.find((product) => product.slug === heroSlug) ?? trending[0];

  return (
    <>
      <Hero product={heroProduct} />
      <CollectionRow collections={collections} />
      <Trending products={trending.filter((product) => product !== heroProduct)} />
      <TryOnBand />
    </>
  );
}
