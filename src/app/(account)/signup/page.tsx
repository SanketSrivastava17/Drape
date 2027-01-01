import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { buttonStyles } from "@/components/ui/button";
import { AuthForm } from "@/features/auth/components/auth-form";
import { AuthShell, FormSkeleton } from "@/features/auth/components/auth-shell";
import { safeNextPath } from "@/features/auth/safe-next";

export const metadata: Metadata = { title: "Create an account" };

type Props = PageProps<"/signup">;

export default function SignupPage({ searchParams }: Props) {
  return (
    <AuthShell title="Join DRAPÉ" intro="One account for saving clothes and checking out.">
      <Suspense fallback={<FormSkeleton fields={3} />}>
        <Form searchParams={searchParams} />
      </Suspense>
    </AuthShell>
  );
}

async function Form({ searchParams }: Pick<Props, "searchParams">) {
  const next = safeNextPath((await searchParams).next);

  return (
    <>
      <AuthForm kind="signup" next={next} />
      <Link
        href={`/login?next=${encodeURIComponent(next)}`}
        className={buttonStyles({ variant: "quiet", className: "mt-5 px-0!" })}
      >
        Already have an account? Log in
      </Link>
    </>
  );
}
