import { Icon } from "./Icon";

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

const testimonialsData: Testimonial[] = [
  {
    quote: "The cleanest starter I've ever used. Everything just works — zero config headaches.",
    author: "Riley Chen",
    role: "Lead Engineer at Aurora Labs",
  },
  {
    quote:
      "Shipping a landing page went from days to hours. The Valibot integration alone saved me from an entire class of bugs.",
    author: "Jordan Okonkwo",
    role: "Independent Developer",
  },
];

function TestimonialCard(t: Testimonial, index: number): string {
  return `
    <div class="reveal card p-6 sm:p-8 lg:p-10" style="transition-delay: ${index * 0.15}s">
      <div class="mb-4 text-accent">${Icon("Quote", 24)}</div>
      <blockquote class="text-base leading-relaxed text-zinc-600">&ldquo;${t.quote}&rdquo;</blockquote>
      <div class="mt-6 border-t border-zinc-100 pt-4">
        <div class="font-medium text-sm text-zinc-900">${t.author}</div>
        <div class="text-xs text-zinc-400">${t.role}</div>
      </div>
    </div>
  `
    .replace(/\s+/g, " ")
    .trim();
}

export function TestimonialsSection(): string {
  return `
    <section id="testimonials" class="section scroll-mt-16 bg-white">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="section-header reveal">
          <h2 class="text-3xl font-bold tracking-tighter text-zinc-900 sm:text-5xl">Loved by builders</h2>
          <p class="mt-3 text-zinc-500">
            Here's what people are saying about LightWeb.
          </p>
        </div>
        <div class="grid gap-6 sm:grid-cols-2">
          ${testimonialsData.map((t, i) => TestimonialCard(t, i)).join("")}
        </div>
      </div>
    </section>
  `
    .replace(/\s+/g, " ")
    .trim();
}
