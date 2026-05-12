import { Icon } from "./Icon";

export function CTASection(): string {
  return `
    <section class="section">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="reveal relative overflow-hidden rounded-2xl bg-zinc-900 px-6 py-12 sm:rounded-3xl sm:px-12 sm:py-20 lg:px-20">
          <div class="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-transparent"></div>
          <div class="relative z-10 mx-auto max-w-2xl text-center">
            <h2 class="text-3xl font-bold tracking-tighter text-white sm:text-4xl lg:text-5xl">
              Ready to build something great?
            </h2>
            <p class="mt-4 text-base leading-relaxed text-zinc-400">
              Start your next project with LightWeb. Zero bloat, maximum velocity.
            </p>
            <div class="mt-8 flex flex-wrap justify-center gap-3">
              <a href="#contact" class="btn-primary bg-white text-zinc-900 hover:bg-zinc-100" style="box-shadow: 0 4px 14px rgba(255,255,255,0.15)">
                ${Icon("Sparkles", 16)}
                Get started
              </a>
              <a href="#features" class="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-700 px-5 py-2.5 text-sm font-semibold text-zinc-300 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-zinc-600 hover:bg-zinc-800 active:translate-y-0">
                Learn more
                ${Icon("ArrowRight", 14)}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
    .replace(/\s+/g, " ")
    .trim();
}
