import { Icon } from "./Icon";

export interface InputProps {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  icon?: string;
}

export function Input(props: InputProps): string {
  const { name, label, type = "text", placeholder, required, icon } = props;
  const inputClass = [
    "block w-full rounded-xl border border-zinc-200 px-4 py-3 text-sm shadow-sm",
    "transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15",
    icon ? "pl-11" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return `
    <div class="mb-5">
      <label for="${name}" class="mb-1.5 block text-sm font-medium text-zinc-700">
        ${label}${required ? ' <span class="text-zinc-400">*</span>' : ""}
      </label>
      <div class="relative">
        ${icon ? `<span class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-zinc-400">${Icon(icon, 16)}</span>` : ""}
        <input
          id="${name}"
          name="${name}"
          type="${type}"
          placeholder="${placeholder ?? ""}"
          ${required ? "required" : ""}
          class="${inputClass}"
          aria-describedby="${name}-error"
        />
      </div>
      <p id="${name}-error" data-error="${name}" class="mt-1.5 text-sm text-red-600" aria-live="polite"></p>
    </div>
  `;
}
