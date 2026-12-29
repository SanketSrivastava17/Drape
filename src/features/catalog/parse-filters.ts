import { z } from "zod";
import type { Filters, PriceBand, Sort } from "./filters";
import { priceBands, sortOptions } from "./filters";
import { departmentSchema } from "./types";

type RawParams = Record<string, string | string[] | undefined>;

// An address can repeat a name (?colour=Red&colour=Blue), so accept one or many.
const list = z
  .union([z.string(), z.array(z.string())])
  .transform((value) => [...new Set([value].flat())].filter((v) => v.length <= 30).slice(0, 20).sort())
  .catch([]);

// `.catch` means: if the value is wrong, quietly use this instead.
const schema = z.object({
  q: z.string().trim().transform((text) => text.slice(0, 60)).catch(""),
  department: departmentSchema.optional().catch(undefined),
  category: list,
  size: list,
  colour: list,
  price: z.enum(Object.keys(priceBands) as [PriceBand]).optional().catch(undefined),
  sort: z.enum(Object.keys(sortOptions) as [Sort]).catch("newest"),
});

export function parseFilters(params: RawParams): Filters {
  return schema.parse(params);
}
