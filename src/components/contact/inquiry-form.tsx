"use client";

import Link from "next/link";
import Script from "next/script";
import {
  startTransition,
  useActionState,
  useCallback,
  useEffect,
  useRef,
} from "react";
import { CircleCheck } from "lucide-react";
import { sendInquiry, type InquiryState } from "@/app/contact/actions";
import {
  contactMethods,
  equipmentTypes,
  serviceOptions,
  urgencyLevels,
} from "@/lib/inquiry-options";

type TurnstileApi = {
  render: (el: HTMLElement, options: { sitekey: string }) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const initialState: InquiryState = { status: "idle" };
const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const inputClass =
  "mt-2 w-full rounded-lg border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-body/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 aria-invalid:border-red-600";
const labelClass = "font-semibold text-ink";
const optionalTag = <span className="font-normal text-body"> (optional)</span>;

function FieldError({ id, errors }: { id: string; errors?: string[] }) {
  if (!errors?.length) return null;
  return (
    <p id={id} className="mt-2 text-sm font-medium text-red-700">
      {errors[0]}
    </p>
  );
}

export function InquiryForm() {
  const [state, formAction, pending] = useActionState(
    sendInquiry,
    initialState,
  );
  const errors = state.fieldErrors ?? {};
  const successRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);

  const renderWidget = useCallback(() => {
    if (!siteKey || !widgetRef.current || !window.turnstile) return;
    if (widgetId.current) return;
    widgetId.current = window.turnstile.render(widgetRef.current, {
      sitekey: siteKey,
    });
  }, []);

  useEffect(() => {
    return () => {
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
      widgetId.current = null;
    };
  }, []);

  useEffect(() => {
    if (state.status === "error" && widgetId.current) {
      window.turnstile?.reset(widgetId.current);
    }
    if (state.status === "success") successRef.current?.focus();
  }, [state]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-2xl border border-line bg-mist p-8 focus:outline-none"
      >
        <CircleCheck className="size-10 text-brand" aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-bold">
          Thanks, your inquiry has been sent.
        </h3>
        <p className="mt-3 text-lg leading-relaxed text-body">
          Edward will review it and get back to you to arrange a free discovery
          call. A copy of your inquiry has been sent to your email.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-7">
      {siteKey && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={renderWidget}
        />
      )}

      {/* Honeypot: hidden from people, tempting to bots */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={inputClass}
          />
          <FieldError id="name-error" errors={errors.name} />
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClass}
          />
          <FieldError id="email-error" errors={errors.email} />
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone{optionalTag}
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={inputClass}
          />
          <FieldError id="phone-error" errors={errors.phone} />
        </div>

        <div>
          <label htmlFor="company" className={labelClass}>
            Company or organization{optionalTag}
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            className={inputClass}
          />
        </div>
      </div>

      <fieldset
        aria-invalid={!!errors.services}
        aria-describedby={errors.services ? "services-error" : undefined}
      >
        <legend className={labelClass}>Service needed</legend>
        <p className="mt-1 text-sm text-body">Choose all that apply.</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {serviceOptions.map((option) => (
            <label
              key={option}
              className="flex cursor-pointer items-center gap-3 rounded-lg border border-line px-4 py-3 has-checked:border-brand has-checked:bg-mist"
            >
              <input
                type="checkbox"
                name="services"
                value={option}
                className="size-4 accent-brand"
              />
              {option}
            </label>
          ))}
        </div>
        <FieldError id="services-error" errors={errors.services} />
      </fieldset>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="equipmentType" className={labelClass}>
            Equipment type
          </label>
          <select
            id="equipmentType"
            name="equipmentType"
            defaultValue=""
            required
            aria-invalid={!!errors.equipmentType}
            aria-describedby={
              errors.equipmentType ? "equipmentType-error" : undefined
            }
            className={inputClass}
          >
            <option value="" disabled>
              Select one
            </option>
            {equipmentTypes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <FieldError id="equipmentType-error" errors={errors.equipmentType} />
        </div>

        <div>
          <label htmlFor="equipmentModel" className={labelClass}>
            Equipment make and model{optionalTag}
          </label>
          <input
            id="equipmentModel"
            name="equipmentModel"
            type="text"
            placeholder="For example, Philips IntelliVue MX450"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <fieldset
          aria-invalid={!!errors.urgency}
          aria-describedby={errors.urgency ? "urgency-error" : undefined}
        >
          <legend className={labelClass}>How urgent is this?</legend>
          <div className="mt-3 flex flex-col gap-3">
            {urgencyLevels.map((option) => (
              <label key={option} className="flex items-center gap-3">
                <input
                  type="radio"
                  name="urgency"
                  value={option}
                  className="size-4 accent-brand"
                />
                {option}
              </label>
            ))}
          </div>
          <FieldError id="urgency-error" errors={errors.urgency} />
        </fieldset>

        <fieldset
          aria-invalid={!!errors.contactMethod}
          aria-describedby={
            errors.contactMethod ? "contactMethod-error" : undefined
          }
        >
          <legend className={labelClass}>
            How would you like to be contacted?
          </legend>
          <div className="mt-3 flex flex-col gap-3">
            {contactMethods.map((option) => (
              <label key={option} className="flex items-center gap-3">
                <input
                  type="radio"
                  name="contactMethod"
                  value={option}
                  className="size-4 accent-brand"
                />
                {option}
              </label>
            ))}
          </div>
          <FieldError id="contactMethod-error" errors={errors.contactMethod} />
        </fieldset>
      </div>

      <div>
        <label htmlFor="details" className={labelClass}>
          Details
        </label>
        <p className="mt-1 text-sm text-body">
          What is happening, any error codes, and when the problem started.
        </p>
        <textarea
          id="details"
          name="details"
          rows={6}
          required
          aria-invalid={!!errors.details}
          aria-describedby={errors.details ? "details-error" : undefined}
          className={inputClass}
        />
        <FieldError id="details-error" errors={errors.details} />
      </div>

      {siteKey && <div ref={widgetRef} />}

      {state.status === "error" && state.message && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 px-4 py-3 font-medium text-red-800"
        >
          {state.message}
        </p>
      )}

      <div className="flex flex-col gap-3">
        <button
          type="submit"
          disabled={pending}
          className="self-start rounded-lg bg-ink px-7 py-4 text-lg font-semibold text-white transition-colors hover:bg-brand-deeper disabled:opacity-60"
        >
          {pending ? "Sending..." : "Send inquiry"}
        </button>
        <p className="text-sm text-body">
          By sending this form, you agree to our{" "}
          <Link href="/privacy" className="font-semibold text-brand-deep">
            privacy policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
