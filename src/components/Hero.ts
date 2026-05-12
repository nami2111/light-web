import { Icon } from "./Icon";

export function Hero(): string {
  return `
    <section class="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-4 pt-20 text-center sm:px-6 lg:px-8">
      <div class="relative z-10 mx-auto max-w-4xl -translate-y-24">
        <h1 class="reveal text-5xl font-bold tracking-tighter text-zinc-900 sm:text-6xl md:text-7xl lg:text-8xl leading-none" style="transition-delay: 0.1s">
          Build lightning-fast web experiences
        </h1>
        <p class="reveal mx-auto mt-6 max-w-lg text-base leading-relaxed text-zinc-500" style="transition-delay: 0.2s">
          A lightweight, zero-bloat starter for modern landing pages. Ship faster with less.
        </p>
        <div class="reveal mt-8 flex flex-wrap justify-center gap-3" style="transition-delay: 0.3s">
          <a href="#features" class="btn-primary">
            ${Icon("Sparkles", 16)}
            Explore features
          </a>
          <a href="#contact" class="btn-ghost">
            Get in touch
            ${Icon("ArrowRight", 14)}
          </a>
        </div>
      </div>
      <div class="absolute bottom-6 left-1/2 z-10 -translate-x-1/2">
        <div class="flex flex-col items-center gap-1.5 text-zinc-400">
          <span class="text-[10px] font-medium uppercase tracking-widest">Scroll</span>
          <div class="h-8 w-px bg-zinc-300"></div>
        </div>
      </div>
    </section>
  `
    .replace(/\s+/g, " ")
    .trim();
}
