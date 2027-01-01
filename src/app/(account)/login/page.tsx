import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { buttonStyles } from "@/components/ui/button";
import { AuthForm } from "@/features/auth/components/auth-form";
import { AuthShell, FormSkeleton } from "@/features/auth/components/auth-shell";
import { safeNextPath } from "@/features/auth/safe-next";

export const metadata: Metadata = { title: "Log in" };

type Props = PageProps<"/login">;

export default function LoginPage({ searchParams }: Props) {
  return (
    <AuthShell title="Log in" intro="Your wishlist, bag and orders, kept for you.">
      <Suspense fallback={<FormSkeleton />}>
        <Form searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  );
}

async function Form({ searchParams }: Pick<Props, "searchParams">) {
  const next = safeNextPath((await searchParams).next);

  return (
    <>
      <AuthForm kind="login" next={next} />
      <div className="flex flex-wrap gap-x-8 pt-5">
        <Link href="/forgot-password" className={buttonStyles({ variant: "quiet", className: "px-0!" })}>
          Forgot password?
        </Link>
        <Link
          href={`/signup?next=${encodeURIComponent(next)}`}
          className={buttonStyles({ variant: "quiet", className: "px-0!" })}
        >
          Create an account
        </Link>
      </div>
    </>
  );
}
