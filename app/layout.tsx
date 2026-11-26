import type { Metadata } from "next";
import localFont from "next/font/local";
import { isProductionDeployment, siteOrigin } from "@/lib/seo/origin";
import "./globals.css";

const montserrat = localFont({ src: "./fonts/montserrat.woff2", weight: "600", variable: "--local-montserrat" });
const manrope = localFont({ src: "./fonts/manrope.woff2", weight: "400", variable: "--local-manrope" });
const poppins = localFont({ src: "./fonts/poppins-medium-italic.woff2", weight: "500", style: "italic",
  variable: "--local-poppins", preload: false });
const inter = localFont({ src: "./fonts/inter.woff2", weight: "400", variable: "--local-inter", preload: false });

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  icons: { icon: { url: "/favicon.png", type: "image/png", sizes: "64x64" } },
  robots: { index: isProductionDeployment, follow: isProductionDeployment },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NZ" className={[montserrat.variable, manrope.variable, poppins.variable, inter.variable].join(" ")}>
      <body>{children}</body>
    </html>
  );
}
