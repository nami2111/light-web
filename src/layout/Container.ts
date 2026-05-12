export function Container(children: string, className = ""): string {
  return `<div class="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 ${className}">${children}</div>`;
}
