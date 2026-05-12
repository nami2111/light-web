export interface TextareaProps {
  name: string;
  label: string;
  placeholder?: string;
  required?: boolean;
}

export function Textarea(props: TextareaProps): string {
  const { name, label, placeholder, required } = props;

  return `
    <div class="mb-5">
      <label for="${name}" class="mb-1.5 block text-sm font-medium text-zinc-700">
        ${label}${required ? ' <span class="text-zinc-400">*</span>' : ""}
      </label>
      <textarea
        id="${name}"
        name="${name}"
        rows="4"
        placeholder="${placeholder ?? ""}"
        ${required ? "required" : ""}
        class="block w-full resize-y rounded-xl border border-zinc-200 px-4 py-3 text-sm shadow-sm transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
        aria-describedby="${name}-error"
      ></textarea>
      <p id="${name}-error" data-error="${name}" class="mt-1.5 text-sm text-red-600" aria-live="polite"></p>
    </div>
  `
    .replace(/\s+/g, " ")
    .trim();
}
