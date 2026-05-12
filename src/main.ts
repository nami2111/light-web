import "./styles/main.css";
import { Navbar, initNavbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { FeaturesSection } from "./components/Features";
import { TestimonialsSection } from "./components/Testimonials";
import { CTASection } from "./components/CTA";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { setupForm } from "./components/Form";
import { initIcons } from "./lib/icons";
import { initScrollReveal } from "./lib/scrollReveal";
import { pipe, object, string, email, nonEmpty, minLength } from "valibot";

const ContactSchema = object({
  name: pipe(string(), nonEmpty("Please enter your name")),
  email: pipe(string(), nonEmpty("Please enter your email"), email("Please enter a valid email")),
  message: pipe(string(), minLength(10, "Message must be at least 10 characters")),
});

type ContactData = { name: string; email: string; message: string };

const app = document.querySelector<HTMLDivElement>("#app")!;

function render() {
  app.innerHTML = `
    ${Navbar()}
    <main>
      ${Hero()}
      ${FeaturesSection()}
      ${TestimonialsSection()}
      ${CTASection()}
      ${ContactSection()}
    </main>
    ${Footer()}
  `;

  initNavbar();
  initIcons();
  initScrollReveal();

  const form = app.querySelector("form");
  if (form) {
    setupForm(form, {
      schema: ContactSchema,
      onSubmit: (_data: ContactData) => {
        return new Promise((resolve) => {
          setTimeout(() => {
            resolve();
          }, 1200);
        });
      },
    });
  }
}

render();
