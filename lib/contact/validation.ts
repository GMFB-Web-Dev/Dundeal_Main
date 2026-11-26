import { z } from "zod";
import { emailAddress } from "@/lib/content/schema";

import { formLimits, type EnquiryField } from "./fields";

const nameField = z.string().trim().min(1).max(formLimits.name)
  .refine((name) => !Array.from(name).some((character) => character.charCodeAt(0) < 32));

const phoneField = z.string().trim().max(formLimits.phone).refine((value) =>
  value === "" || (/^\+?[\d(). -]+$/.test(value) && value.replace(/\D/g, "").length >= 7));

export const enquirySchema = z.strictObject({
  firstName: nameField,
  lastName: nameField,
  email: z.string().trim().pipe(emailAddress),
  phone: phoneField,
  service: z.string().min(1).max(40),
  message: z.string().trim().min(1).max(formLimits.message),
  consent: z.literal(true),
  website: z.literal(""),
  "cf-turnstile-response": z.string().trim().min(1).max(formLimits.token),
});

export type Enquiry = z.infer<typeof enquirySchema>;
export const fieldMessages: Record<EnquiryField, string> = {
  firstName: "Enter your first name.",
  lastName: "Enter your last name.",
  email: "Enter a valid email address.",
  phone: "Enter a valid phone number or leave it blank.",
  service: "Choose one of the listed services.",
  message: "Enter a message of up to 3,000 characters.",
  consent: "Confirm that we can contact you about your enquiry.",
};

export function isEnquiryField(value: unknown): value is EnquiryField {
  return typeof value === "string" && Object.hasOwn(fieldMessages, value);
}
