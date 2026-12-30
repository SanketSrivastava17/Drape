type Candidate = { slug: string; category: { name: string } };

/** Same category first, then others from the same department, never the product itself. */
export function pickSimilar<T extends Candidate>(all: T[], current: Candidate, limit = 4): T[] {
  const others = all.filter((product) => product.slug !== current.slug);
  const sameCategory = (product: T) => product.category.name === current.category.name;
  return [...others.filter(sameCategory), ...others.filter((p) => !sameCategory(p))].slice(0, limit);
}
