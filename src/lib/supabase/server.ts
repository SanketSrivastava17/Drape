import "server-only";
import { createServerClient } from "@supabase/ssr";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { getEnv } from "@/lib/env";
import { sessionCookieOptions } from "./cookie-options";

/**
 * Talks to Supabase as whoever is making this request, so the database's
 * "Owner only" rules apply to them. Make a new one every time; never share it.
 */
export async function createSessionClient() {
  const env = getEnv();
  const cookieStore = await cookies();
  // Supabase reads the clock to see if the token expired, which Next.js only
  // allows for a real request, not while preparing a page ahead of a click.
  await io();

  return createServerClient(env.SUPABASE_URL, env.SUPABASE_PUBLISHABLE_KEY, {
    cookieOptions: sessionCookieOptions,
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Pages may not write cookies while being drawn. proxy.ts has already renewed them.
        }
      },
    },
  });
}
