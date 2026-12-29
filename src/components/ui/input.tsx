import { Field } from "@base-ui/react/field";
import type { ComponentProps } from "react";

type InputProps = Omit<ComponentProps<typeof Field.Control>, "className"> & {
  label: string;
  hint?: string;
  error?: string;
};

export function Input({ label, hint, error, name, ...props }: InputProps) {
  return (
    <Field.Root name={name} invalid={Boolean(error)} className="grid gap-1.5">
      <Field.Label className="font-semibold">{label}</Field.Label>
      <Field.Control
        className="min-h-12 w-full rounded-tag border border-slate bg-white px-4 placeholder:text-slate data-invalid:border-2 data-invalid:border-madder"
        {...props}
      />
      {hint && !error && (
        <Field.Description className="text-sm text-slate">{hint}</Field.Description>
      )}
      {error && (
        <Field.Error match className="text-sm font-medium text-madder">
          {error}
        </Field.Error>
      )}
    </Field.Root>
  );
}
