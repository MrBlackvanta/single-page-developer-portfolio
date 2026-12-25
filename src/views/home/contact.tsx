import { Rings } from "@/components/effects";
import ContactForm from "./contact-form";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-x-clip bg-charcoal"
    >
      <Rings className="pointer-events-none absolute bottom-24 -left-86 text-white md:bottom-7 md:-left-92 lg:bottom-12 lg:-left-51" />
      <div className="relative v-container flex flex-col items-center pt-15 pb-22 md:pb-23 lg:flex-row lg:items-start lg:justify-between lg:pt-21">
        <div className="max-w-111 text-center lg:text-left">
          <h2
            id="contact-title"
            className="text-display-sm text-white md:text-display-md xl:text-display"
          >
            Contact
          </h2>
          <p className="mt-5 md:text-body lg:mt-9">
            I would love to hear about your project and how I could help. Please
            fill in the form, and I’ll get back to you as soon as possible.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
