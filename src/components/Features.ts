import { Icon } from "./Icon";

export interface FeatureCard {
  icon: string;
  title: string;
  description: string;
  wide?: boolean;
}

export const featuresData: FeatureCard[] = [
  {
    icon: "zap",
    title: "Blazing fast",
    description:
      "Built on Vite and Tailwind v4. Sub-second HMR and tiny production bundles out of the box.",
  },
  {
    icon: "shield",
    title: "Type safe",
    description:
      "Full TypeScript with strict mode and Valibot validation. Catch errors before they ship.",
    wide: true,
  },
  {
    icon: "code",
    title: "Developer friendly",
    description: "Minimal config, zero bloat. Everything you need, nothing you don't.",
  },
];

function FeatureCard(card: FeatureCard, index: number): string {
  const wide = card.wide ? "lg:col-span-2" : "";
  return `
    <div class="reveal card p-6 sm:p-8 lg:p-10 ${wide}" style="--i: ${index}; transition-delay: ${index * 0.12}s">
      <div class="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10 text-accent">
        ${Icon(card.icon, 20)}
      </div>
      <h3 class="text-lg font-semibold tracking-tight text-zinc-900">${card.title}</h3>
      <p class="mt-2 max-w-sm text-sm leading-relaxed text-zinc-500">${card.description}</p>
    </div>
  `
    .replace(/\s+/g, " ")
    .trim();
}

export function FeaturesSection(data = featuresData): string {
  return `
    <section id="features" class="section scroll-mt-16">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="section-header reveal">
          <h2 class="text-3xl font-bold tracking-tighter text-zinc-900 sm:text-5xl">Everything you need</h2>
          <p class="mt-3 text-zinc-500">
            Built with lightweight tools that don't get in your way.
          </p>
        </div>
        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          ${data.map((f, i) => FeatureCard(f, i)).join("")}
        </div>
      </div>
    </section>
  `
    .replace(/\s+/g, " ")
    .trim();
}
