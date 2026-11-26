"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import type { ContentLink, SiteSettings } from "@/lib/content/schema";
import type { PagePath } from "@/lib/content/routes";
import { AssetIcon } from "@/components/ui/asset-icon";
import { Logo } from "./logo";

type NavbarProps = {
  path: PagePath;
  items: SiteSettings["navigation"];
  serviceItems: ContentLink[];
  phone: string;
  phoneLabel: string;
};

function ServicesLinks({ items, path, onSelect }: {
  items: ContentLink[];
  path: PagePath;
  onSelect: () => void;
}) {
  return (
    <ul>
      {items.map(({ href, label }) => (
        <li key={href}>
          <Link className="nav-link" href={href} aria-current={path === href ? "page" : undefined} onClick={onSelect}>
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Navbar({ path, items, serviceItems, phone, phoneLabel }: NavbarProps) {
  const [desktopOpen, setDesktopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const desktopId = useId();
  const mobileId = useId();
  const mobileServicesId = useId();
  const desktopGroup = useRef<HTMLLIElement>(null);
  const desktopToggle = useRef<HTMLButtonElement>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const mobileDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!desktopOpen) return;
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !desktopGroup.current?.contains(event.target)) setDesktopOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (desktopGroup.current?.contains(document.activeElement)) desktopToggle.current?.focus();
      setDesktopOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [desktopOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 60rem)");
    const closeAtDesktop = () => {
      if (desktop.matches) mobileDialog.current?.close();
    };
    desktop.addEventListener("change", closeAtDesktop);
    return () => {
      document.body.style.overflow = previous;
      desktop.removeEventListener("change", closeAtDesktop);
    };
  }, [mobileOpen]);

  function closeMobile() {
    mobileDialog.current?.close();
  }

  function openMobile() {
    const dialog = mobileDialog.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setMobileOpen(true);
  }

  function onMobileClosed() {
    setMobileOpen(false);
    setMobileServices(false);
    if (menuToggle.current?.getClientRects().length) menuToggle.current.focus({ preventScroll: true });
  }

  function navClass(link: ContentLink) {
    const current = path === link.href || (link.href === "/services" && path === "/new-builds");
    return "nav-link" + (current ? " nav-link--active" : "");
  }

  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Logo eager />
        <nav aria-label="Main navigation" className="desktop-nav">
          <ul className="desktop-nav-list">
            {items.map((item) => item.href === "/services" ? (
              <li
                className="nav-disclosure"
                key={item.href}
                ref={desktopGroup}
                onPointerEnter={(event) => { if (event.pointerType === "mouse") setDesktopOpen(true); }}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse" && !event.currentTarget.contains(document.activeElement)) {
                    setDesktopOpen(false);
                  }
                }}
                onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setDesktopOpen(false); }}
              >
                <Link href={item.href} className={navClass(item)} aria-current={path === item.href ? "page" : undefined}
                  onClick={() => setDesktopOpen(false)}>{item.label}</Link>
                <button
                  type="button"
                  aria-label="Service links"
                  aria-expanded={desktopOpen}
                  aria-controls={desktopId}
                  className="disclosure-button"
                  ref={desktopToggle}
                  onClick={() => setDesktopOpen((open) => !open)}
                >
                  <AssetIcon name="chevron-down" />
                </button>
                <div id={desktopId} className="desktop-submenu" hidden={!desktopOpen}>
                  <ServicesLinks items={serviceItems} path={path} onSelect={() => setDesktopOpen(false)} />
                </div>
              </li>
            ) : (
              <li key={item.href}>
                <Link className={navClass(item)} href={item.href} aria-current={path === item.href ? "page" : undefined}>{item.label}</Link>
              </li>
            ))}
          </ul>
          <a href={"tel:" + phone} className="phone-button">{phoneLabel}</a>
        </nav>
        <button
          type="button"
          ref={menuToggle}
          aria-expanded={mobileOpen}
          aria-controls={mobileId}
          className="mobile-menu-toggle"
          onClick={openMobile}
        >
          <span className="menu-lines" aria-hidden="true" />
          Menu
        </button>
      </div>
      <dialog
        id={mobileId}
        ref={mobileDialog}
        className="mobile-dialog"
        aria-label="Site menu"
        onClose={onMobileClosed}
        onClick={(event) => { if (event.target === event.currentTarget) closeMobile(); }}

      >
        <div className="site-container mobile-panel">
          <button type="button" className="mobile-close" onClick={closeMobile}>Close menu <span aria-hidden="true">×</span></button>
          <nav aria-label="Mobile navigation">
            <ul className="mobile-nav-list">
              {items.map((item) => (
                <li key={item.href}>
                  <div className="mobile-nav-row">
                    <Link className={navClass(item)} href={item.href} onClick={closeMobile}
                      aria-current={path === item.href ? "page" : undefined}>{item.label}</Link>
                    {item.href === "/services" && (
                      <button
                        className="disclosure-button"
                        type="button"
                        aria-label="Service links"
                        aria-controls={mobileServicesId}
                        aria-expanded={mobileServices}
                        onClick={() => setMobileServices((open) => !open)}
                      >
                        <AssetIcon name="chevron-down" />
                      </button>
                    )}
                  </div>
                  {item.href === "/services" && (
                    <div className="mobile-submenu" id={mobileServicesId} hidden={!mobileServices}>
                      <ServicesLinks items={serviceItems} path={path} onSelect={closeMobile} />
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <a href={"tel:" + phone} className="phone-button">{phoneLabel}</a>
        </div>
      </dialog>
    </header>
  );
}
