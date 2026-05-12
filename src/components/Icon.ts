import { cn } from "../lib/utils";

export function Icon(name: string, size = 16, className?: string): string {
  const style = `width:${size}px;height:${size}px;display:inline-block`;
  return `<i data-lucide="${name}" class="${cn(className)}" style="${style}"></i>`;
}
