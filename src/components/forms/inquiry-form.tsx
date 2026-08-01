"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button-link";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<"name" | "email" | "phone" | "message" | "topic", string>>;

export function InquiryForm({
  formType,
  className,
}: {
  formType: "contact" | "consultation";
  className?: string;
}) {
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(
    null,
  );

  function validate(form: FormData): Errors {
    const next: Errors = {};
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    if (name.length < 2) next.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Please enter a valid email";
    }
    if (phone.length < 6) next.phone = "Please enter a phone number";
    if (message.length < 10) {
      next.message = "Please share a little more detail";
    }
    return next;
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const form = new FormData(formEl);

    // Honeypot
    if (String(form.get("website") ?? "")) {
      setStatus({
        ok: true,
        message: "Thank you — we will be in touch shortly.",
      });
      return;
    }

    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus({
        ok: false,
        message: "Please check the highlighted fields.",
      });
      return;
    }

    setPending(true);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const topic = String(form.get("topic") ?? "").trim();

    const subject =
      formType === "consultation"
        ? `Consultation request from ${name}`
        : `Website enquiry from ${name}`;
    const body = [
      `Type: ${formType}`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      topic ? `Topic: ${topic}` : null,
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;

    setStatus({
      ok: true,
      message:
        formType === "consultation"
          ? "Thank you — your email app should open so you can send the consultation request."
          : "Thank you — your email app should open so you can send the message.",
    });
    formEl.reset();
    setPending(false);
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn("surface-panel border border-border p-6 sm:p-8", className)}
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" required error={errors.name} />
        <Field
          label="Email"
          name="email"
          type="email"
          required
          error={errors.email}
        />
        <Field
          label="Phone"
          name="phone"
          type="tel"
          required
          error={errors.phone}
        />
        {formType === "consultation" ? (
          <Field
            label="Area of interest"
            name="topic"
            placeholder="e.g. Property, tax, family"
            error={errors.topic}
          />
        ) : (
          <div className="hidden sm:block" />
        )}
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full border border-border bg-white/70 px-3 py-2.5 text-sm text-ink outline-none transition focus:border-brass focus:ring-2 focus:ring-brass/30"
          placeholder={
            formType === "consultation"
              ? "Briefly describe your situation…"
              : "How can we help?"
          }
        />
        {errors.message ? (
          <p className="mt-1 text-xs text-red-700">{errors.message}</p>
        ) : null}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" disabled={pending}>
          {pending
            ? "Sending…"
            : formType === "consultation"
              ? "Request Consultation"
              : "Send Message"}
        </Button>
        <p className="text-xs text-muted-foreground">
          Consultations are held by phone or WhatsApp.
        </p>
      </div>

      {status ? (
        <p
          className={cn(
            "mt-5 border px-4 py-3 text-sm",
            status.ok
              ? "border-brass/40 bg-brass/10 text-ink"
              : "border-red-200 bg-red-50 text-red-800",
          )}
          role="status"
        >
          {status.message}
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full border border-border bg-white/70 px-3 py-2.5 text-sm text-ink outline-none transition focus:border-brass focus:ring-2 focus:ring-brass/30"
      />
      {error ? <p className="mt-1 text-xs text-red-700">{error}</p> : null}
    </div>
  );
}
