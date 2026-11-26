const approvedOrigin = "https://www.dundealbuildingltd.co.nz";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || approvedOrigin;

export const siteOrigin = new URL(siteUrl);

if (
  siteOrigin.protocol !== "https:" || siteOrigin.pathname !== "/" ||
  siteOrigin.username || siteOrigin.password || siteOrigin.search || siteOrigin.hash || siteOrigin.port
) {
  throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTPS origin without a path, port or credentials.");
}

export const isProductionDeployment = process.env.NODE_ENV === "production" && process.env.VERCEL_ENV === "production";

export function absoluteUrl(path: string) {
  return new URL(path, siteOrigin).href;
}
