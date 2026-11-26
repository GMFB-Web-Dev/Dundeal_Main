import Link from "next/link";
import type { ContentLink } from "@/lib/content/schema";

export function ButtonArrow() {
  return <span className="button-arrow" aria-hidden="true" />;
}

export function ButtonLink({ href, label, accessibleLabel }: ContentLink & { accessibleLabel?: string }) {
  return (
    <Link href={href} className="brand-button" aria-label={accessibleLabel}>
      {label}
      <ButtonArrow />
    </Link>
  );
}
