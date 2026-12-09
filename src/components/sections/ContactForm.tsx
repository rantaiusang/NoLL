
"use client";

import type { FormEvent } from "react";
import { Send } from "lucide-react";

type ContactFormProps = {
  recipient: string;
};

export function ContactForm({ recipient }: ContactFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    const formData = new FormData(form);

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const inquiry = String(formData.get("inquiry") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!recipient.trim()) {
      window.alert("Contact email is currently unavailable.");
      return;
    }

    const emailSubject = `[NoL Inquiry] ${subject}`;

    const emailBody = [
      "Hello NoL,",
      "",
      "I would like to get in touch regarding the following inquiry.",
      "",
      `Name: ${name}`,
      `Reply Email: ${email}`,
      `Inquiry Type: ${inquiry}`,
      "",
      "Message:",
      message,
      "",
      "Best regards,",
      name,
    ].join("\n");

    const mailtoUrl =
      `mailto:${recipient}` +
      `?subject=${encodeURIComponent(emailSubject)}` +
      `&body=${encodeURIComponent(emailBody)}`;

    window.location.href = mailtoUrl;
  }

  const fieldClass =
    "mt-2 min-h-12 w-full rounded border border-line bg-bg px-4 py-3 text-fg outline-none transition-colors placeholder:text-muted focus:border-blue focus:ring-1 focus:ring-blue";

  const labelClass = "block text-sm font-medium text-fg";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Your Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Enter your name"
            required
            maxLength={100}
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Email Address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            maxLength={254}
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-inquiry" className={labelClass}>
          Inquiry Type
        </label>
        <select
          id="contact-inquiry"
          name="inquiry"
          required
          defaultValue=""
          className={fieldClass}
        >
          <option value="" disabled>
            Select an inquiry type
          </option>
          <option value="Website Development">Website Development</option>
          <option value="Landing Page">Landing Page</option>
          <option value="Website Customization">Website Customization</option>
          <option value="Digital Platform">Digital Platform</option>
          <option value="Technical Collaboration">Technical Collaboration</option>
          <option value="Technology Discussion">Technology Discussion</option>
          <option value="Other">Other Inquiry</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-subject" className={labelClass}>
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          placeholder="What would you like to discuss?"
          required
          maxLength={150}
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>
          Your Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          placeholder="Tell us about your project, requirements or ideas..."
          required
          minLength={10}
          maxLength={5000}
          className={`${fieldClass} min-h-36 resize-y`}
        />
      </div>

      <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-5 text-muted">
          Your email application will open with the recipient,
          subject and message prepared for you. You must send the
          email from your email application.
        </p>

        <button
          type="submit"
          disabled={!recipient.trim()}
          className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded bg-blue px-6 font-medium text-bg transition-colors hover:bg-blue-hover active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          <Send aria-hidden="true" className="size-4" />
          Submit Inquiry
        </button>
      </div>
    </form>
  );
}
