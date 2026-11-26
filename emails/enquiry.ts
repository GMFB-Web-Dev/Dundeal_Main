import type { Enquiry } from "@/lib/contact/validation";

const escapes: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => escapes[character]);
}

export function enquiryEmail(enquiry: Enquiry, service: string, siteOrigin: URL) {
  const logo = escapeHtml(new URL("/brand/dundeal-logo.png", siteOrigin).href);
  const heading = "New website enquiry";
  const details = [
    ["First name", enquiry.firstName],
    ["Last name", enquiry.lastName],
    ["Email", enquiry.email],
    ["Phone", enquiry.phone || "Not supplied"],
    ["Service", service],
    ["Consent to respond", "Yes"],
  ];
  const rows = details.map(([label, value]) =>
    '<tr><th scope="row" align="left" style="width:34%;padding:9px 14px 9px 0;font-size:14px;vertical-align:top;border-top:1px solid #e4e4e4;">' +
    escapeHtml(label) + '</th><td style="padding:9px 0;font-size:15px;overflow-wrap:anywhere;border-top:1px solid #e4e4e4;">' +
    escapeHtml(value) + "</td></tr>").join("");

  const html = [
    '<!doctype html><html lang="en-NZ" dir="ltr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' + heading + '</title></head>',
    '<body style="margin:0;background:#eee;color:#171717;font-family:Arial,Helvetica,sans-serif;">',
    '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#eee;"><tr><td align="center" style="padding:16px;">',
    '<table role="presentation" cellspacing="0" cellpadding="0" width="100%" style="max-width:600px;background:#fff;border:1px solid #ddd;">',
    '<tr><td style="background:#000;border-bottom:4px solid #fffd6a;padding:22px;">',
    '<img src="' + logo + '" width="196" height="71" alt="Dundeal Building" style="display:block;border:0;height:auto;max-width:100%;color:#fffd6a;"></td></tr>',
    '<tr><td style="padding:24px 22px;line-height:1.55;">',
    '<h1 style="margin:0 0 14px;font-size:25px;line-height:1.25;letter-spacing:1px;">' + heading + '</h1>',
    '<p style="margin:0 0 20px;">Reply to this email to contact the sender about their enquiry.</p>',
    '<table width="100%" cellspacing="0" cellpadding="0" aria-label="Enquiry details">' + rows + '</table>',
    '<h2 style="margin:24px 0 8px;font-size:18px;">Message</h2>',
    '<p style="margin:0;overflow-wrap:anywhere;">' + escapeHtml(enquiry.message).replace(/\r\n?|\n/g, "<br>") + '</p>',
    '</td></tr></table></td></tr></table></body></html>',
  ].join("");

  const text = [
    "Dundeal Building — " + heading,
    "Reply to this email to contact the sender about their enquiry.",
    ...details.map(([label, value]) => label + ": " + value),
    "Message\n" + enquiry.message,
  ].join("\n\n");

  return { html, text };
}
