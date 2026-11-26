import Link from "next/link";
import { AssetIcon } from "@/components/ui/asset-icon";
import type { SiteSettings } from "@/lib/content/schema";
import type { PagePath } from "@/lib/content/routes";
import { Logo } from "./logo";

export function Footer({ settings, path }: { settings: SiteSettings; path: PagePath }) {
  const { facebook, footerNavigation, footerCredit } = settings;

  return (
    <footer className="site-footer">
      <div className="site-container footer-grid">
        <Logo />
        <nav aria-label="Footer navigation">
          <ul className="footer-links">
            {footerNavigation.map(({ href, label }) => {
              const active = href === path || (href === "/services" && path === "/new-builds");
              return (
                <li key={href}>
                  <Link href={href} className={"nav-link" + (active ? " nav-link--active" : "")}
                    aria-current={href === path ? "page" : undefined}>{label}</Link>
                </li>
              );
            })}
          </ul>
        </nav>
        {facebook && (
          <a className="footer-social" href={facebook} aria-label="Dundeal Building on Facebook">
            <AssetIcon name="facebook" />
          </a>
        )}
        <p className="footer-credit">
          © {footerCredit.year} Developed by <a href={footerCredit.url}>{footerCredit.name}</a> All rights reserved.
        </p>
      </div>
    </footer>
  );
}
