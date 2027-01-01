/** How the login cookies are stored, shared by server.ts and proxy.ts. */
export const sessionCookieOptions = {
  httpOnly: true, // page scripts cannot read the tokens
  secure: process.env.NODE_ENV === "production", // sent over HTTPS only (localhost counts)
  sameSite: "lax" as const, // not sent with forms posted from other websites
};
