import { z } from "zod";

// One set of rules, used by the browser (quick feedback) and again by the server.
const email = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email("Enter a valid email address"));
const newPassword = z
  .string()
  .min(8, "Use at least 8 characters")
  .max(72, "Use 72 characters or fewer");
const fullName = z
  .string()
  .trim()
  .min(1, "Enter your name")
  .max(80, "Use 80 characters or fewer");

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password"),
});
export const signupSchema = z.object({ fullName, email, password: newPassword });
export const forgotSchema = z.object({ email });
export const resetSchema = z.object({ password: newPassword });
export const profileSchema = z.object({ fullName });

/** What a server action sends back when it does not move to another page. */
export type FormResult = { error?: string; message?: string } | undefined;
