import { z } from "zod";

export const departmentSchema = z.enum(["women", "men"]);
export type Department = z.infer<typeof departmentSchema>;

/** The shape of a product on a listing page. */
export const productSummarySchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  brand: z.string(),
  price: z.number(),
  mrp: z.number(),
  images: z.array(z.object({ url: z.string(), alt: z.string() })).min(1),
});
export type ProductSummary = z.infer<typeof productSummarySchema>;

export const collectionSchema = z.object({
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  // The database wraps each product in a "collection item"; keep only the product.
  products: z.array(z.object({ product: productSummarySchema }).transform((item) => item.product)),
});
export type Collection = z.infer<typeof collectionSchema>;

/** One product's facts, used to build the filter choices. */
export const filterRowSchema = z.object({
  colour: z.string(),
  category: z.object({ name: z.string() }),
  variants: z.array(z.object({ size: z.string(), stock: z.number() })),
});
