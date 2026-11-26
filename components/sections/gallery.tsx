"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { SectionBlock } from "@/lib/content/schema";
import { AssetIcon } from "@/components/ui/asset-icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { SiteImage } from "@/components/ui/site-image";

function pageOffsets(rail: HTMLUListElement) {
  const slides = Array.from(rail.children) as HTMLLIElement[];
  const perPage = Number.parseInt(getComputedStyle(rail).getPropertyValue("--gallery-visible"), 10) || 1;
  const max = Math.max(0, rail.scrollWidth - rail.clientWidth);
  if (max < 2 || !slides.length) return [0];

  const start = slides[0].offsetLeft;
  return Array.from(new Set(slides
    .filter((_, index) => index % perPage === 0)
    .map((slide) => Math.min(max, slide.offsetLeft - start))));
}

export function Gallery({ gallery }: { gallery: SectionBlock<"gallery"> }) {
  const rail = useRef<HTMLUListElement>(null);
  const railId = useId();
  const [offsets, setOffsets] = useState([0]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const element = rail.current;
    if (!element) return;

    let currentOffsets = [0];
    const updateActive = () => {
      const current = element.scrollLeft;
      const closest = currentOffsets.reduce((best, offset, index) =>
        Math.abs(offset - current) < Math.abs(currentOffsets[best] - current) ? index : best, 0);
      setActive(closest);
    };
    const measure = () => {
      currentOffsets = pageOffsets(element);
      setOffsets(currentOffsets);
      updateActive();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    element.addEventListener("scroll", updateActive, { passive: true });
    measure();

    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", updateActive);
    };
  }, [gallery.images.length]);

  function goTo(page: number) {
    if (page < 0 || page >= offsets.length) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.current?.scrollTo({ left: offsets[page], behavior: prefersReducedMotion ? "instant" : "smooth" });
  }

  function onKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    const index = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: offsets.length - 1 };
    if (offsets.length < 2 || !Object.hasOwn(index, event.key)) return;
    event.preventDefault();
    goTo(index[event.key as keyof typeof index]);
  }

  if (!gallery.images.length) return null;
  const hasControls = offsets.length > 1;

  return (
    <section className="section-space gallery-section" aria-label={gallery.ariaLabel}>
      <div className="site-container">
        {gallery.heading && (
          <div className="gallery-heading">
            <SectionHeading {...gallery.heading} align="right" />
          </div>
        )}
        <ul id={railId} className="gallery-rail" ref={rail} tabIndex={hasControls ? 0 : undefined}
          aria-label={gallery.ariaLabel + " gallery"} onKeyDown={onKeyDown}>
          {gallery.images.map((image) => (
            <li className="gallery-tile" key={image.src}>
              <SiteImage image={image} sizes="(max-width: 39.99rem) 84vw, (max-width: 59.99rem) 45vw, (max-width: 90rem) 30vw, 416px" />
            </li>
          ))}
        </ul>
        {hasControls && (
          <div className="gallery-controls">
            <div className="gallery-dots" aria-label="Gallery pages">
              {offsets.map((offset, index) => (
                <button key={offset} type="button" className="gallery-dot"
                  aria-label={"Show gallery page " + (index + 1)}
                  aria-current={index === active ? "true" : undefined}
                  aria-controls={railId} onClick={() => goTo(index)} />
              ))}
            </div>
            <div className="gallery-arrows">
              <button type="button" className="gallery-arrow" aria-label="Previous photos" aria-controls={railId}
                aria-disabled={active === 0} onClick={() => goTo(active - 1)}>
                <AssetIcon name="previous" />
              </button>
              <button type="button" className="gallery-arrow" aria-label="Next photos" aria-controls={railId}
                aria-disabled={active === offsets.length - 1} onClick={() => goTo(active + 1)}>
                <AssetIcon name="next" />
              </button>
            </div>
            <p className="sr-only" aria-live="polite">Page {active + 1} of {offsets.length}</p>
          </div>
        )}
      </div>
    </section>
  );
}
