import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { buttonStyles } from "@/components/ui/button";
import { AuthForm } from "@/features/auth/components/auth-form";
import { AuthShell } from "@/features/auth/components/auth-shell";

export const metadata: Metadata = { title: "Forgot password" };

type Props = PageProps<"/forgot-password">;

export default function ForgotPasswordPage({ searchParams }: Props) {
  return (
    <AuthShell title="Reset password" intro="We will email you a link to choose a new one.">
      <Suspense fallback={null}>
        <Expired searchParams={searchParams} />
      </Suspense>
      <AuthForm kind="forgot" />
      <Link href="/login" className={buttonStyles({ variant: "quiet", className: "mt-5 px-0!" })}>
        Back to log in
      </Link>
    </AuthShell>
  );
}

async function Expired({ searchParams }: Pick<Props, "searchParams">) {
  if (!(await searchParams).expired) return null;
  return (
    <p role="alert" className="pb-5 font-semibold text-madder">
      That link has expired or was opened in a different browser. Ask for a new one.
    </p>
  );
}
