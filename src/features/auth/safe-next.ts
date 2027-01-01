const BASE = "http://drape.invalid";

/**
 * Where to go after logging in. Only ever returns an address inside our own
 * site, so that a crafted login link cannot send a shopper to another one.
 */
export function safeNextPath(value: unknown, fallback = "/account") {
  if (typeof value !== "string" || !value.startsWith("/") || !URL.canParse(value, BASE)) {
    return fallback;
  }
  const url = new URL(value, BASE);
  const path = url.pathname + url.search + url.hash;
  return url.origin === BASE && !path.startsWith("//") ? path : fallback;
}
