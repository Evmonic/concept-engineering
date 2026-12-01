"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { z } from "zod";
import {
  contactMethods,
  equipmentTypes,
  serviceOptions,
  urgencyLevels,
} from "@/lib/enquiry-options";
import { site } from "@/lib/site";

export type EnquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<string, string[]>>;
};

const optionalText = (max: number) => z.string().trim().max(max).optional();

const enquirySchema = z
  .object({
    name: z.string().trim().min(1, "Please enter your name.").max(120),
    email: z
      .string()
      .trim()
      .pipe(z.email("Please enter a valid email address.").max(200)),
    phone: optionalText(40),
    company: optionalText(160),
    services: z
      .array(z.enum(serviceOptions))
      .min(1, "Please choose at least one service."),
    equipmentType: z.enum(equipmentTypes, {
      error: "Please choose an equipment type.",
    }),
    equipmentModel: optionalText(160),
    urgency: z.enum(urgencyLevels, {
      error: "Please choose how urgent this is.",
    }),
    contactMethod: z.enum(contactMethods, {
      error: "Please choose how you would like to be contacted.",
    }),
    details: z
      .string()
      .trim()
      .min(10, "Please add a few details about what you need.")
      .max(5000),
  })
  .refine((data) => data.contactMethod !== "Phone" || data.phone, {
    path: ["phone"],
    message: "Please add a phone number so Edward can call you.",
  });

type Enquiry = z.infer<typeof enquirySchema>;

const field = (formData: FormData, name: string) => {
  const value = formData.get(name);
  return typeof value === "string" ? value : undefined;
};

async function verifyTurnstile(token: string | undefined) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // Not configured yet: rely on the honeypot only.
  if (!token) return false;

  const headerList = await headers();
  const ip =
    headerList.get("cf-connecting-ip") ??
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim();

  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);

  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      { method: "POST", body },
    );
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

function summarize(data: Enquiry) {
  return [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "Not given"}`,
    `Company: ${data.company || "Not given"}`,
    `Services: ${data.services.join(", ")}`,
    `Equipment type: ${data.equipmentType}`,
    `Make and model: ${data.equipmentModel || "Not given"}`,
    `Urgency: ${data.urgency}`,
    `Preferred contact: ${data.contactMethod}`,
    "",
    "Details:",
    data.details,
  ].join("\n");
}

const sendError: EnquiryState = {
  status: "error",
  message: `Sorry, your enquiry could not be sent. Please try again, or email ${site.email}.`,
};

export async function sendEnquiry(
  _prev: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  // Honeypot: real visitors never see or fill this field.
  if (field(formData, "website")) return { status: "success" };

  const parsed = enquirySchema.safeParse({
    name: field(formData, "name"),
    email: field(formData, "email"),
    phone: field(formData, "phone"),
    company: field(formData, "company"),
    services: formData.getAll("services"),
    equipmentType: field(formData, "equipmentType"),
    equipmentModel: field(formData, "equipmentModel"),
    urgency: field(formData, "urgency"),
    contactMethod: field(formData, "contactMethod"),
    details: field(formData, "details"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const human = await verifyTurnstile(field(formData, "cf-turnstile-response"));
  if (!human) {
    return {
      status: "error",
      message: "Please complete the spam check and try again.",
    };
  }

  const data = parsed.data;
  const summary = summarize(data);
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL ?? site.email;

  if (!apiKey || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[enquiry] Email is not configured. Enquiry:\n${summary}`);
      return { status: "success" };
    }
    console.error("[enquiry] RESEND_API_KEY or CONTACT_FROM_EMAIL is missing.");
    return sendError;
  }

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: data.email,
    subject: `New enquiry: ${data.services.join(", ")} (${data.urgency})`,
    text: `New enquiry from the website.\n\n${summary}\n\nReply to this email to respond to ${data.name}.`,
  });

  if (error) {
    console.error("[enquiry] Failed to send notification:", error);
    return sendError;
  }

  // Confirmation to the visitor. A failure here should not fail the enquiry.
  const { error: confirmError } = await resend.emails.send({
    from,
    to: data.email,
    replyTo: to,
    subject: "We've received your enquiry",
    text: [
      `Hi ${data.name},`,
      "",
      `Thank you for contacting ${site.name}. We've received your enquiry, and Edward will review it and get back to you to arrange a free discovery call.`,
      "",
      "Here is a copy of what you sent:",
      "",
      summary,
      "",
      `${site.name}`,
      `${site.email} · ${site.phone}`,
    ].join("\n"),
  });

  if (confirmError) {
    console.error("[enquiry] Failed to send confirmation:", confirmError);
  }

  return { status: "success" };
}
