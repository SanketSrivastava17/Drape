import type { Metadata, Viewport } from "next";
import { Hind, Rozha_One } from "next/font/google";
import { ViewTransition } from "react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { AccountLink } from "@/features/auth/components/account-link";
import "./globals.css";

const rozha = Rozha_One({
  variable: "--font-rozha",
  subsets: ["latin"],
  weight: "400",
});

const hind = Hind({
  variable: "--font-hind",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: { default: "DRAPÉ", template: "%s | DRAPÉ" },
  description: "A fashion store where you see the clothes on yourself.",
};

export const viewport: Viewport = { themeColor: "#1f2a5c" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${rozha.variable} ${hind.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-50 bg-marigold px-4 py-3 font-semibold focus:not-sr-only focus:absolute"
        >
          Skip to content
        </a>
        <Header account={<AccountLink />} />
        {/* Page changes cross-fade; filter changes don't. */}
        <ViewTransition update={{ filter: "none", default: "auto" }}>
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
        </ViewTransition>
        <Footer />
      </body>
    </html>
  );
}
