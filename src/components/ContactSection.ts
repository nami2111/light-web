import { Container } from "../layout/Container";
import { Form } from "./Form";
import { Input } from "./Input";
import { Textarea } from "./Textarea";
import { Icon } from "./Icon";

export function ContactSection(): string {
  return `
    <section id="contact" class="section scroll-mt-16 bg-white">
      ${Container(`
        <div class="section-header reveal">
          <h2 class="text-3xl font-bold tracking-tighter text-zinc-900 sm:text-5xl">Get in touch</h2>
          <p class="mt-3 text-zinc-500">
            Have a question or idea? Drop us a message.
          </p>
        </div>
        <div class="reveal mx-auto max-w-lg" style="transition-delay: 0.15s">
          ${Form(
            `
            <div class="space-y-0">
              ${Input({
                name: "name",
                label: "Name",
                placeholder: "Your name",
                required: true,
                icon: "user",
              })}
              ${Input({
                name: "email",
                label: "Email",
                type: "email",
                placeholder: "you@example.com",
                required: true,
                icon: "mail",
              })}
              ${Textarea({
                name: "message",
                label: "Message",
                placeholder: "What's on your mind?",
                required: true,
              })}
              <button
                type="submit"
                id="submit-btn"
                class="btn-primary mt-2 w-full"
              >
                ${Icon("Send", 16)}
                <span id="submit-text">Send message</span>
                <span id="submit-spinner" class="hidden"><span class="spinner"></span></span>
              </button>
              <p id="form-success" class="mt-4 hidden text-center text-sm text-emerald-600 font-medium">
                Thanks! We received your message.
              </p>
            </div>
          `,
            "rounded-2xl border border-zinc-200/50 bg-white p-6 sm:p-8 shadow-[0_1px_3px_0_rgba(0,0,0,0.04)]",
          )}
        </div>
      `)}
    </section>
  `
    .replace(/\s+/g, " ")
    .trim();
}
