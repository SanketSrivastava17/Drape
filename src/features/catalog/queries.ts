import "server-only";
import { cacheLife } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { discountPercent } from "@/lib/price";
import { type FilterOptions, type Filters, priceBands, sortSizes, toSearchQuery } from "./filters";
import { pickSimilar } from "./similar";
import {
  collectionSchema,
  type Department,
  filterRowSchema,
  type ProductDetail,
  productDetailSchema,
  productSummarySchema,
  similarCandidateSchema,
} from "./types";

const productFields =
  "id, slug, name, brand, price, mrp, images:product_images(url, alt)" as const;

export async function getProducts(filters: Filters) {
  "use cache";
  cacheLife("minutes");

  const { department, category, size, colour, price, sort, q } = filters;
  // "!inner" means: keep a product only if this linked row matches too.
  const sizeJoin = size.length ? ", available:product_variants!inner(size)" : "";

  let query = createPublicClient()
    .from("products")
    .select(`${productFields}, category:categories!inner(department, name)${sizeJoin}`)
    .order("position", { referencedTable: "images" });

  // Different filters must all match (AND). Choices inside one filter may match any (OR).
  if (department) query = query.eq("category.department", department);
  if (category.length) query = query.in("category.name", category);
  if (colour.length) query = query.in("colour", colour);
  if (size.length) query = query.in("available.size", size).gt("available.stock", 0);
  if (price) {
    const { min, max } = priceBands[price];
    query = query.gte("price", min);
    if (max) query = query.lt("price", max);
  }
  if (q) {
    const words = toSearchQuery(q);
    if (!words) return [];
    query = query.textSearch("search", words, { config: "english" });
  }
  if (sort === "price-low") query = query.order("price", { ascending: true });
  if (sort === "price-high") query = query.order("price", { ascending: false });
  query = query.order("created_at", { ascending: false });

  const { data, error } = await query;
  if (error) throw new Error(`Could not load products: ${error.message}`);
  const products = productSummarySchema.array().parse(data);

  // The database has no discount column, so this one sort happens here.
  if (sort === "discount") {
    const off = (p: (typeof products)[number]) => discountPercent(p.price, p.mrp);
    products.sort((a, b) => off(b) - off(a));
  }
  return products;
}

/** The choices to show in the filter panel. Sizes appear only if something is in stock. */
export async function getFilterOptions(department?: Department): Promise<FilterOptions> {
  "use cache";
  cacheLife("minutes");

  let query = createPublicClient()
    .from("products")
    .select(
      "colour, category:categories!inner(name, department), variants:product_variants(size, stock)",
    );
  if (department) query = query.eq("category.department", department);

  const { data, error } = await query;
  if (error) throw new Error(`Could not load filters: ${error.message}`);
  const rows = filterRowSchema.array().parse(data);
  const unique = (values: string[]) => [...new Set(values)].sort();

  return {
    category: unique(rows.map((row) => row.category.name)),
    colour: unique(rows.map((row) => row.colour)),
    size: sortSizes(
      unique(rows.flatMap((row) => row.variants.filter((v) => v.stock > 0).map((v) => v.size))),
    ),
  };
}

export async function getTrendingProducts() {
  "use cache";
  cacheLife("minutes");

  const { data, error } = await createPublicClient()
    .from("products")
    .select(productFields)
    .eq("is_trending", true)
    .order("created_at", { ascending: false })
    .order("position", { referencedTable: "images" })
    .limit(8);
  if (error) throw new Error(`Could not load trending products: ${error.message}`);
  return productSummarySchema.array().parse(data);
}

export async function getCollections() {
  "use cache";
  cacheLife("minutes");

  const { data, error } = await createPublicClient()
    .from("collections")
    .select(
      `slug, title, description, products:collection_products(product:products(${productFields}))`,
    )
    .order("title", { ascending: false })
    .order("position", { referencedTable: "products" })
    .order("position", { referencedTable: "products.product.images" });
  if (error) throw new Error(`Could not load collections: ${error.message}`);
  return collectionSchema.array().parse(data);
}

export async function getCollection(slug: string) {
  return (await getCollections()).find((collection) => collection.slug === slug);
}

/** One product with its photos, category and sizes, or null if the address is wrong. */
export async function getProduct(slug: string) {
  "use cache";
  cacheLife("minutes");

  const { data, error } = await createPublicClient()
    .from("products")
    .select(
      `${productFields}, description, fabric, colour, category:categories!inner(name, department), variants:product_variants(size, stock, body_chest_cm, body_waist_cm, body_hips_cm, foot_length_cm)`,
    )
    .eq("slug", slug)
    .order("position", { referencedTable: "images" })
    .order("position", { referencedTable: "variants" })
    .maybeSingle();
  if (error) throw new Error(`Could not load the product: ${error.message}`);
  return data ? productDetailSchema.parse(data) : null;
}

export async function getSimilarProducts(product: ProductDetail) {
  "use cache";
  cacheLife("minutes");

  const { data, error } = await createPublicClient()
    .from("products")
    .select(`${productFields}, category:categories!inner(name, department)`)
    .eq("category.department", product.category.department)
    .order("created_at", { ascending: false })
    .order("position", { referencedTable: "images" });
  if (error) throw new Error(`Could not load similar products: ${error.message}`);
  return pickSimilar(similarCandidateSchema.array().parse(data), product);
}
