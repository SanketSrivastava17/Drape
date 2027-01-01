import type { Metadata } from "next";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Stitch } from "@/components/ui/stitch";
import { logout } from "@/features/auth/actions";
import { AuthForm } from "@/features/auth/components/auth-form";
import { AuthShell, FormSkeleton } from "@/features/auth/components/auth-shell";
import { getAccount } from "@/features/auth/queries";

export const metadata: Metadata = { title: "Your account" };

export default function AccountPage() {
  return (
    <AuthShell title="Your account" intro="Your details, and the way out.">
      <Suspense fallback={<FormSkeleton fields={1} />}>
        <Details />
      </Suspense>
    </AuthShell>
  );
}

async function Details() {
  const account = await getAccount();

  return (
    <>
      <p className="pb-5">
        Logged in as <strong className="break-all">{account.email}</strong>
      </p>
      {/* A different shopper gets a fresh form, never the last one's name. */}
      <AuthForm key={account.email} kind="profile" defaults={{ fullName: account.fullName }} />
      <Stitch className="my-8 text-indigo" />
      <form action={logout}>
        <Button type="submit" variant="outline">
          Log out
        </Button>
      </form>
    </>
  );
}
