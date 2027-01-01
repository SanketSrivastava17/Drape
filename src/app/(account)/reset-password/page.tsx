import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AuthForm } from "@/features/auth/components/auth-form";
import { AuthShell, FormSkeleton } from "@/features/auth/components/auth-shell";
import { getUser } from "@/features/auth/queries";

export const metadata: Metadata = { title: "New password" };

export default function ResetPasswordPage() {
  return (
    <AuthShell title="New password" intro="Choose one you have not used here before.">
      <Suspense fallback={<FormSkeleton fields={1} />}>
        <Form />
      </Suspense>
    </AuthShell>
  );
}

// Only reachable once the emailed link has logged the shopper in.
async function Form() {
  if (!(await getUser())) redirect("/forgot-password?expired=1");
  return <AuthForm kind="reset" />;
}
