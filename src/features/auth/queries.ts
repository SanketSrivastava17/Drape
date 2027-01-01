import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { createSessionClient } from "@/lib/supabase/server";

/** Who is making this request, or null. The token's signature is checked. */
export const getUser = cache(async () => {
  const supabase = await createSessionClient();
  const { data } = await supabase.auth.getClaims();
  return data ? { id: data.claims.sub, email: data.claims.email ?? "" } : null;
});

/** For private pages and actions: sends strangers to login, then back again. */
export async function requireUser(returnTo: string) {
  const user = await getUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(returnTo)}`);
  return user;
}

/** The logged-in shopper's own details. Takes no id, so no one else's can be asked for. */
export async function getAccount() {
  const user = await requireUser("/account");
  const supabase = await createSessionClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .maybeSingle();
  if (error) throw new Error(`Could not load the profile: ${error.message}`);
  return { email: user.email, fullName: (data?.full_name as string | null) ?? "" };
}
