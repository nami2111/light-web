export function Stack(children: string, className = ""): string {
  return `<div class="flex flex-col gap-4 ${className}">${children}</div>`;
}

export function HStack(children: string, className = ""): string {
  return `<div class="flex flex-row gap-4 ${className}">${children}</div>`;
}
