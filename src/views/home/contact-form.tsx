"use client";

import {
  EMPTY_ENQUIRY,
  FIELD_ORDER,
  sendEnquiry,
  validateEnquiry,
  type Enquiry,
  type EnquiryErrors,
} from "@/lib";
import { useEffect, useState, type SubmitEvent } from "react";
import ContactField from "./contact-field";

type Status = "idle" | "invalid" | "sending" | "sent" | "failed";

const NO_ERRORS: EnquiryErrors = {};
const SENT_NOTE_DURATION = 3000;
const TRAP_FIELD = "topic";

export default function ContactForm() {
  const [enquiry, setEnquiry] = useState(EMPTY_ENQUIRY);
  const [showErrors, setShowErrors] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [attempts, setAttempts] = useState(0);

  const errors = showErrors ? validateEnquiry(enquiry) : NO_ERRORS;
  const sending = status === "sending";

  useEffect(() => {
    if (status !== "sent") return;

    const timer = setTimeout(() => setStatus("idle"), SENT_NOTE_DURATION);
    return () => clearTimeout(timer);
  }, [status]);

  function control(field: keyof Enquiry) {
    return {
      id: field,
      name: field,
      value: enquiry[field],
      onChange: (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
      ) => setEnquiry({ ...enquiry, [field]: event.target.value }),
      required: true,
      readOnly: sending,
      placeholder: " ",
      "aria-invalid": Boolean(errors[field]),
      "aria-describedby": errors[field] ? `${field}-error` : undefined,
    };
  }

  function settle(outcome: Status) {
    setStatus(outcome);
    setAttempts((count) => count + 1);
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const found = validateEnquiry(enquiry);
    const firstInvalid = FIELD_ORDER.find((field) => found[field]);

    if (firstInvalid) {
      setShowErrors(true);
      settle("invalid");
      const invalidControl = form.elements.namedItem(firstInvalid);
      if (invalidControl instanceof HTMLElement) invalidControl.focus();
      return;
    }

    setShowErrors(false);
    setStatus("sending");

    const trap = new FormData(form).get(TRAP_FIELD);
    const sent = await sendEnquiry(enquiry, trap);

    if (sent) setEnquiry(EMPTY_ENQUIRY);
    settle(sent ? "sent" : "failed");
  }

  return (
    <form
      method="post"
      noValidate
      onSubmit={handleSubmit}
      className="mt-12 w-full max-w-111 lg:mt-0"
    >
      <div className="grid gap-8">
        <ContactField id="name" label="Name" error={errors.name}>
          <input
            {...control("name")}
            autoComplete="name"
            className="peer/control v-field uppercase"
          />
        </ContactField>
        <ContactField id="email" label="Email" error={errors.email}>
          <input
            {...control("email")}
            type="email"
            autoComplete="email"
            className="peer/control v-field uppercase"
          />
        </ContactField>
        <ContactField id="message" label="Message" error={errors.message}>
          <textarea
            {...control("message")}
            className="peer/control v-field field-sizing-content max-h-80 min-h-27 resize-none"
          />
        </ContactField>
      </div>
      <div aria-hidden="true" className="sr-only">
        <label htmlFor={TRAP_FIELD}>Leave this field empty</label>
        <input
          id={TRAP_FIELD}
          name={TRAP_FIELD}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div className="relative mt-8 text-right">
        <button
          type="submit"
          aria-disabled={sending || undefined}
          className="v-link min-w-36 text-left aria-disabled:cursor-progress"
        >
          {sending ? "Sending…" : "Send message"}
        </button>
        <output className="absolute top-full right-0 mt-1.5">
          <span key={attempts} className="grid *:col-start-1 *:row-start-1">
            <span
              data-show={status === "sent" ? "" : undefined}
              className="v-note text-mint"
            >
              Thanks, your message is on its way.
            </span>
            <span
              data-show={status === "failed" ? "" : undefined}
              className="v-note text-coral"
            >
              Your message didn’t send. Please try again.
            </span>
            {status === "invalid" && (
              <span className="sr-only">
                Please check the highlighted fields.
              </span>
            )}
          </span>
        </output>
      </div>
    </form>
  );
}
