import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { safeNextPath } from "@/features/auth/safe-next";
import { createSessionClient } from "@/lib/supabase/server";

/** Where the links in Supabase's emails land: swaps the one-time code for a login. */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const code = searchParams.get("code");

  if (code) {
    const supabase = await createSessionClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) redirect(safeNextPath(searchParams.get("next")));
  }
  redirect("/forgot-password?expired=1");
}
