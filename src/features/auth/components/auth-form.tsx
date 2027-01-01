"use client";

import { useLayoutEffect, useState, useSyncExternalStore, useTransition } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { login, requestPasswordReset, signup, updatePassword, updateProfile } from "../actions";
import {
  type FormResult,
  forgotSchema,
  loginSchema,
  profileSchema,
  resetSchema,
  signupSchema,
} from "../schemas";
import { zodResolver } from "../zod-resolver";

type Values = Record<string, string>;
type FieldSpec = {
  name: string;
  label: string;
  type: string;
  autoComplete: string;
  hint?: string;
};
type FormSpec = {
  schema: z.ZodType<Values>;
  fields: FieldSpec[];
  submit: string;
  action: (values: Values, next: string) => Promise<FormResult>;
};

const fullName = { name: "fullName", label: "Your name", type: "text", autoComplete: "name" };
const email = { name: "email", label: "Email", type: "email", autoComplete: "email" };
const password = { name: "password", label: "Password", type: "password" };
const newPassword = { ...password, autoComplete: "new-password", hint: "At least 8 characters" };

const forms = {
  login: {
    schema: loginSchema,
    fields: [email, { ...password, autoComplete: "current-password" }],
    submit: "Log in",
    action: login,
  },
  signup: {
    schema: signupSchema,
    fields: [fullName, email, newPassword],
    submit: "Create account",
    action: signup,
  },
  forgot: {
    schema: forgotSchema,
    fields: [email],
    submit: "Send reset link",
    action: requestPasswordReset,
  },
  reset: {
    schema: resetSchema,
    fields: [{ ...newPassword, label: "New password" }],
    submit: "Save password",
    action: updatePassword,
  },
  profile: {
    schema: profileSchema,
    fields: [fullName],
    submit: "Save name",
    action: updateProfile,
  },
} satisfies Record<string, FormSpec>;

type Props = { kind: keyof typeof forms; next?: string; defaults?: Values };

export function AuthForm({ kind, next = "/account", defaults }: Props) {
  const spec: FormSpec = forms[kind];
  const form = useForm<Values>({
    resolver: zodResolver(spec.schema),
    defaultValues: Object.fromEntries(
      spec.fields.map(({ name }) => [name, defaults?.[name] ?? ""]),
    ),
  });
  const [result, setResult] = useState<FormResult>();
  const [pending, startTransition] = useTransition();
  // False in the server's HTML, true once the page's JavaScript is running.
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  // Next.js keeps pages you leave alive. Forget typed passwords and old messages.
  const { reset } = form;
  useLayoutEffect(
    () => () => {
      reset();
      setResult(undefined);
    },
    [reset],
  );

  const onSubmit = form.handleSubmit((values) => {
    setResult(undefined);
    startTransition(async () => {
      const answer = await spec.action(values, next);
      setResult(answer);
      if (answer && !answer.error) reset(values);
    });
  });

  return (
    // "post" keeps the password out of the address bar if JavaScript is not ready.
    <form method="post" noValidate onSubmit={onSubmit} className="grid gap-5">
      {spec.fields.map(({ name, ...field }) => (
        <Input
          key={name}
          {...field}
          {...form.register(name)}
          defaultValue={defaults?.[name]}
          error={form.formState.errors[name]?.message}
        />
      ))}
      {result?.error && (
        <p role="alert" className="font-semibold text-madder">
          {result.error}
        </p>
      )}
      {result?.message && (
        <p role="status" className="font-semibold">
          {result.message}
        </p>
      )}
      <Button type="submit" disabled={!ready || pending}>
        {pending ? "Please wait..." : spec.submit}
      </Button>
    </form>
  );
}
