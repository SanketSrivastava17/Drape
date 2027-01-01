"use server";

// Anyone can call these directly, so each one checks what it receives.
import type { AuthError } from "@supabase/supabase-js";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createSessionClient } from "@/lib/supabase/server";
import { requireUser } from "./queries";
import { safeNextPath } from "./safe-next";
import {
  type FormResult,
  forgotSchema,
  loginSchema,
  profileSchema,
  resetSchema,
  signupSchema,
} from "./schemas";

const INVALID = { error: "Please check the form and try again." };

const MESSAGES: Record<string, string> = {
  invalid_credentials: "Email or password is incorrect.",
  user_already_exists: "An account with this email already exists. Log in instead.",
  email_address_invalid: "That email address cannot be used.",
  email_not_confirmed: "Confirm your email first. Check your inbox.",
  weak_password: "Choose a stronger password.",
  same_password: "Choose a password you have not used before.",
};

function explain(error: AuthError) {
  if (error.status === 429) return "Too many attempts. Wait a few minutes and try again.";
  return MESSAGES[error.code ?? ""] ?? "Something went wrong. Please try again.";
}

/** The link Supabase puts in its emails. It only accepts addresses we have allowed. */
async function emailLink(next: string) {
  const origin = (await headers()).get("origin");
  return `${origin}/auth/confirm?next=${encodeURIComponent(next)}`;
}

export async function login(values: unknown, next: string): Promise<FormResult> {
  const input = loginSchema.safeParse(values);
  if (!input.success) return INVALID;

  const supabase = await createSessionClient();
  const { error } = await supabase.auth.signInWithPassword(input.data);
  if (error) return { error: explain(error) };

  redirect(safeNextPath(next), "replace");
}

export async function signup(values: unknown, next: string): Promise<FormResult> {
  const input = signupSchema.safeParse(values);
  if (!input.success) return INVALID;
  const { email, password, fullName } = input.data;

  const supabase = await createSessionClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName }, // read by the database trigger
      emailRedirectTo: await emailLink(safeNextPath(next)),
    },
  });
  if (error) return { error: explain(error) };
  // No session means email confirmation is switched on.
  if (!data.session) return { message: "Check your email to finish creating your account." };

  redirect(safeNextPath(next), "replace");
}

export async function requestPasswordReset(values: unknown): Promise<FormResult> {
  const input = forgotSchema.safeParse(values);
  if (!input.success) return INVALID;

  const supabase = await createSessionClient();
  const { error } = await supabase.auth.resetPasswordForEmail(input.data.email, {
    redirectTo: await emailLink("/reset-password"),
  });
  if (error?.status === 429) return { error: explain(error) };
  if (error) console.error("Password reset email failed:", error.code);

  // The same answer whether or not the account exists, so nobody can check.
  return { message: "If there is an account for that email, a reset link is on its way." };
}

export async function updatePassword(values: unknown): Promise<FormResult> {
  const input = resetSchema.safeParse(values);
  if (!input.success) return INVALID;
  await requireUser("/reset-password");

  const supabase = await createSessionClient();
  const { error } = await supabase.auth.updateUser({ password: input.data.password });
  if (error) return { error: explain(error) };

  redirect("/account", "replace");
}

export async function updateProfile(values: unknown): Promise<FormResult> {
  const input = profileSchema.safeParse(values);
  if (!input.success) return INVALID;
  const user = await requireUser("/account");

  const supabase = await createSessionClient();
  const { data, error } = await supabase
    .from("profiles")
    .update({ full_name: input.data.fullName })
    .eq("id", user.id)
    .select("id");
  if (error || !data.length) return { error: "Could not save your name. Please try again." };

  return { message: "Saved." };
}

export async function logout() {
  const supabase = await createSessionClient();
  // "local" logs out this device only, not the shopper's other ones.
  await supabase.auth.signOut({ scope: "local" });
  redirect("/", "replace");
}
