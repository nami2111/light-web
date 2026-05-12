import { Icon } from "./Icon";

export function Footer(): string {
  return `
    <footer class="border-t border-zinc-200/50 bg-zinc-50">
      <div class="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div class="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div class="flex items-center gap-2 text-sm font-medium text-zinc-900">
            ${Icon("zap", 16, "text-accent")}
            LightWeb
          </div>
          <div class="flex items-center gap-6 text-xs text-zinc-400">
            <span>&copy; ${new Date().getFullYear()} LightWeb. All rights reserved.</span>
            <span class="hidden sm:inline">&middot;</span>
            <a href="#features" class="transition hover:text-zinc-600">Features</a>
            <a href="#contact" class="transition hover:text-zinc-600">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  `
    .replace(/\s+/g, " ")
    .trim();
}
