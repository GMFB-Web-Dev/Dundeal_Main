export const turnstileAction = "contact";

export const formLimits = {
  name: 80,
  phone: 40,
  message: 3000,
  token: 2048,
  bodyBytes: 16 * 1024,
};

export type EnquiryField = "firstName" | "lastName" | "email" | "phone" | "service" | "message" | "consent";

export type ContactResponse =
  | { ok: true }
  | { ok: false; message: string; fieldErrors?: Partial<Record<EnquiryField, string>> };
