import type { Resolver } from "react-hook-form";
import type { z } from "zod";

/** Lets React Hook Form check fields with our Zod rules, without another package. */
export function zodResolver<T extends Record<string, string>>(schema: z.ZodType<T>): Resolver<T> {
  return (values) => {
    const result = schema.safeParse(values);
    if (result.success) return { values: result.data, errors: {} };

    const errors: Record<string, { type: string; message: string }> = {};
    for (const issue of result.error.issues) {
      // The first problem of each field is the one worth showing.
      errors[String(issue.path[0])] ??= { type: "zod", message: issue.message };
    }
    return { values: {}, errors: errors as never };
  };
}
