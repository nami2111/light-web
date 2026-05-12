import { Icon } from "./Icon";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  name: string;
  label: string;
  options: SelectOption[];
  required?: boolean;
  icon?: string;
}

export function Select(props: SelectProps): string {
  const { name, label, options, required, icon } = props;

  return `
    <div class="mb-4">
      <label for="${name}" class="mb-1 block text-sm font-medium text-gray-700">
        ${label}${required ? ' <span class="text-red-500">*</span>' : ""}
      </label>
      <div class="relative">
        ${icon ? `<span class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">${Icon(icon, 16)}</span>` : ""}
        <select
          id="${name}"
          name="${name}"
          ${required ? "required" : ""}
          class="block w-full rounded-lg border border-gray-300 ${icon ? "pl-10" : "px-3"} py-2 text-sm shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          aria-describedby="${name}-error"
        >
          ${options.map((o) => `<option value="${o.value}">${o.label}</option>`).join("\n          ")}
        </select>
      </div>
      <p id="${name}-error" data-error="${name}" class="mt-1 text-sm text-red-600" aria-live="polite"></p>
    </div>
  `;
}
