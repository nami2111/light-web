export function Grid(children: string, className = ""): string {
  return `<div class="grid gap-4 ${className}">${children}</div>`;
}
