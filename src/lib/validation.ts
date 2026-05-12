import { type GenericSchema, safeParse } from "valibot";

export type FormErrors = Partial<Record<string, string>>;

export function validateForm<T extends Record<string, unknown>>(
  schema: GenericSchema<T>,
  values: Record<string, FormDataEntryValue>,
): { data?: T; errors?: FormErrors } {
  const result = safeParse(schema, values);
  if (result.success) {
    return { data: result.output as T };
  }
  const errors: FormErrors = {};
  for (const issue of result.issues) {
    const key = issue.path?.[0]?.key;
    if (typeof key === "string" && !errors[key]) {
      errors[key] = issue.message;
    }
  }
  return { errors };
}
