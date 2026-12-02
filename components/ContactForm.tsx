"use client";

import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

interface FormValues {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const STORAGE_KEYS = {
  name: "contactName",
  email: "contactEmail",
  message: "contactMessage",
} as const;

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const FALLBACK_ACCESS_KEY = "bcef195c-9b4d-4792-be35-4040ce9a9e52";

function isValidName(name: string): boolean {
  return /^[a-zA-Z\s\-']{2,}$/.test(name);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateValues(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.name = "Name is required";
  } else if (!isValidName(trimmedName)) {
    errors.name = "Please enter a valid name (letters only, min 2 chars)";
  }

  if (!trimmedEmail) {
    errors.email = "Email is required";
  } else if (!isValidEmail(trimmedEmail)) {
    errors.email = "Enter a valid email";
  }

  if (!trimmedMessage) {
    errors.message = "Message cannot be empty";
  } else if (trimmedMessage.length < 10) {
    errors.message = "Please write at least 10 characters";
  }

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedFields, setValidatedFields] = useState<
    Partial<Record<keyof FormValues, boolean>>
  >({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [botcheck, setBotcheck] = useState(false);

  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const savedName = sessionStorage.getItem(STORAGE_KEYS.name) ?? "";
      const savedEmail = sessionStorage.getItem(STORAGE_KEYS.email) ?? "";
      const savedMessage = sessionStorage.getItem(STORAGE_KEYS.message) ?? "";

      if (savedName || savedEmail || savedMessage) {
        setValues({
          name: savedName,
          email: savedEmail,
          message: savedMessage,
        });
      }
    } catch {
      // Ignore sessionStorage read failures
    }
  }, []);

  useEffect(() => {
    if (isSubmitted && successRef.current) {
      successRef.current.focus();
    }
  }, [isSubmitted]);

  function handleChange(field: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    try {
      sessionStorage.setItem(STORAGE_KEYS[field], value);
    } catch {
      // Ignore sessionStorage write failures
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    setSubmitError(null);
    const nextErrors = validateValues(values);
    setErrors(nextErrors);
    setValidatedFields({ name: true, email: true, message: true });

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    if (botcheck) {
      setIsSubmitted(true);
      return;
    }

    const accessKey =
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ||
      FALLBACK_ACCESS_KEY;

    setIsSubmitting(true);

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && result.success !== false) {
        setValues({ name: "", email: "", message: "" });
        setErrors({});
        setValidatedFields({});
        try {
          sessionStorage.removeItem(STORAGE_KEYS.name);
          sessionStorage.removeItem(STORAGE_KEYS.email);
          sessionStorage.removeItem(STORAGE_KEYS.message);
        } catch {
          // Ignore sessionStorage cleanup failures
        }
        setIsSubmitted(true);
      } else {
        setSubmitError(
          result.message ||
            "Something went wrong sending your message. Please email me directly.",
        );
      }
    } catch {
      setSubmitError(
        "Network error while sending your message. Please check your connection or email me directly.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isSubmitted) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        aria-live="polite"
        className="surface-card border-l-2 border-l-[var(--colour-heading)] p-8 focus:outline-none sm:p-10"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-[var(--colour-heading)]"
            aria-hidden="true"
          />
          <div className="space-y-3">
            <h3 className="font-display text-lg font-medium text-[var(--colour-heading)]">
              Message sent successfully
            </h3>
            <p className="text-sm text-[var(--colour-text-muted)]">
              Thanks for reaching out! I&apos;ll get back to you soon.
            </p>
            <button
              type="button"
              onClick={() => setIsSubmitted(false)}
              className="btn-secondary !px-3.5 !py-2 font-mono !text-[11px] uppercase tracking-wider"
            >
              Send another message
            </button>
          </div>
        </div>
      </div>
    );
  }

  function inputBorderClass(field: keyof FormValues): string {
    if (errors[field]) {
      return "border-[var(--colour-danger)]";
    }
    if (validatedFields[field]) {
      return "border-[var(--colour-heading)]";
    }
    return "border-[var(--colour-border)]";
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="surface-card space-y-6 p-6 sm:p-10"
    >
      <input
        type="checkbox"
        name="botcheck"
        checked={botcheck}
        onChange={(e) => setBotcheck(e.target.checked)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {submitError && (
        <div
          role="alert"
          className="rounded border border-[var(--colour-danger)] bg-[var(--colour-surface-muted)] px-4 py-3 text-sm text-[var(--colour-danger)]"
        >
          {submitError}
        </div>
      )}

      <div>
        <label
          htmlFor="contact-name"
          className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--colour-text-muted)]"
        >
          Your name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={values.name}
          onChange={(e) => handleChange("name", e.target.value)}
          aria-describedby="name-error"
          aria-invalid={
            errors.name ? "true" : validatedFields.name ? "false" : undefined
          }
          placeholder="Your name"
          className={`w-full border-0 border-b bg-transparent px-0 py-2.5 text-sm text-[var(--colour-heading)] placeholder:text-[var(--colour-text-subtle)] transition-colors focus:border-[var(--colour-heading)] focus:outline-none ${inputBorderClass("name")}`}
        />
        <p
          id="name-error"
          aria-live="polite"
          className="mt-1.5 min-h-4 text-xs font-medium text-[var(--colour-danger)]"
        >
          {errors.name ?? ""}
        </p>
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--colour-text-muted)]"
        >
          Email address
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={values.email}
          onChange={(e) => handleChange("email", e.target.value)}
          aria-describedby="email-error"
          aria-invalid={
            errors.email ? "true" : validatedFields.email ? "false" : undefined
          }
          placeholder="you@example.com"
          className={`w-full border-0 border-b bg-transparent px-0 py-2.5 text-sm text-[var(--colour-heading)] placeholder:text-[var(--colour-text-subtle)] transition-colors focus:border-[var(--colour-heading)] focus:outline-none ${inputBorderClass("email")}`}
        />
        <p
          id="email-error"
          aria-live="polite"
          className="mt-1.5 min-h-4 text-xs font-medium text-[var(--colour-danger)]"
        >
          {errors.email ?? ""}
        </p>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--colour-text-muted)]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={values.message}
          onChange={(e) => handleChange("message", e.target.value)}
          aria-describedby="message-error"
          aria-invalid={
            errors.message
              ? "true"
              : validatedFields.message
                ? "false"
                : undefined
          }
          placeholder="Tell me about an internship opportunity, project, or question..."
          className={`w-full resize-y border-0 border-b bg-transparent px-0 py-2.5 text-sm text-[var(--colour-heading)] placeholder:text-[var(--colour-text-subtle)] transition-colors focus:border-[var(--colour-heading)] focus:outline-none ${inputBorderClass("message")}`}
        />
        <p
          id="message-error"
          aria-live="polite"
          className="mt-1.5 min-h-4 text-xs font-medium text-[var(--colour-danger)]"
        >
          {errors.message ?? ""}
        </p>
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary font-mono text-xs uppercase tracking-widest disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
