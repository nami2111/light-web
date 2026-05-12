import { Icon } from "./Icon";
import { observeNavbarScroll } from "../lib/scrollReveal";

export function Navbar(): string {
  return `
    <nav id="navbar" class="fixed inset-x-0 top-0 z-50 glass transition-all duration-300">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#" class="flex items-center gap-2 text-base font-semibold tracking-tight text-zinc-900">
          ${Icon("zap", 18, "text-accent")}
          LightWeb
        </a>
        <div class="flex items-center gap-4 text-sm sm:gap-8">
          <a href="#features" class="text-zinc-500 transition hover:text-zinc-900">Features</a>
          <a href="#testimonials" class="text-zinc-500 transition hover:text-zinc-900">Testimonials</a>
          <a href="#contact" class="text-zinc-500 transition hover:text-zinc-900">Contact</a>
        </div>
      </div>
    </nav>
  `
    .replace(/\s+/g, " ")
    .trim();
}

export function initNavbar(): void {
  const nav = document.getElementById("navbar");
  if (nav) observeNavbarScroll(nav);
}
