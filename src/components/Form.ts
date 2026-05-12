import { type GenericSchema } from "valibot";
import { validateForm, type FormErrors } from "../lib/validation";

export interface FormConfig<T> {
  schema: GenericSchema<T>;
  onSubmit: (data: T) => void | Promise<void>;
}

export function Form(children: string, className = ""): string {
  return `<form novalidate class="${className}">${children}</form>`;
}

export function setupForm<T extends Record<string, unknown>>(
  formEl: HTMLFormElement,
  config: FormConfig<T>,
): () => void {
  const submitBtn = formEl.querySelector<HTMLButtonElement>("#submit-btn");
  const submitText = formEl.querySelector<HTMLElement>("#submit-text");
  const submitSpinner = formEl.querySelector<HTMLElement>("#submit-spinner");
  const successEl = formEl.querySelector<HTMLElement>("#form-success");

  const setLoading = (loading: boolean) => {
    if (!submitBtn || !submitText || !submitSpinner) return;
    submitBtn.disabled = loading;
    submitText.classList.toggle("hidden", loading);
    submitSpinner.classList.toggle("hidden", !loading);
  };

  const handleSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    const data = new FormData(formEl);
    const values = Object.fromEntries(data);
    const result = validateForm(config.schema, values);

    clearErrors(formEl);
    if (successEl) successEl.classList.add("hidden");

    if (result.errors) {
      showErrors(formEl, result.errors);
      return;
    }

    if (result.data) {
      setLoading(true);
      try {
        await config.onSubmit(result.data);
        formEl.reset();
        if (successEl) successEl.classList.remove("hidden");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleBlur = (e: FocusEvent) => {
    const target = e.target as HTMLElement;
    if (target.matches("[name]") && formEl.contains(target)) {
      const data = new FormData(formEl);
      const values = Object.fromEntries(data);
      const result = validateForm(config.schema, values);
      const fieldName = target.getAttribute("name")!;
      const errorEl = formEl.querySelector(`[data-error="${fieldName}"]`);
      if (errorEl) {
        errorEl.textContent = result.errors?.[fieldName] ?? "";
      }
    }
  };

  formEl.addEventListener("submit", handleSubmit);
  formEl.addEventListener("blur", handleBlur, true);

  return () => {
    formEl.removeEventListener("submit", handleSubmit);
    formEl.removeEventListener("blur", handleBlur, true);
  };
}

function clearErrors(form: HTMLFormElement) {
  form.querySelectorAll("[data-error]").forEach((el) => (el.textContent = ""));
}

function showErrors(form: HTMLFormElement, errors: FormErrors) {
  for (const [key, message] of Object.entries(errors)) {
    const el = form.querySelector(`[data-error="${key}"]`);
    if (el && message) el.textContent = message;
  }
}
