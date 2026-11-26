import Image from "next/image";
import type { SiteImage as ImageData } from "@/lib/content/schema";

export function SiteImage({
  image,
  sizes,
  decorative = false,
  eager = false,
  position,
}: {
  image: ImageData;
  sizes: string;
  decorative?: boolean;
  eager?: boolean;
  position?: string;
}) {
  const focal = image.focal;
  return (
    <Image
      src={image.src}
      alt={decorative ? "" : image.alt}
      fill
      sizes={sizes}
      className="object-cover"
      style={{ objectPosition: position ?? (focal ? focal.x + "% " + focal.y + "%" : undefined) }}
      fetchPriority={eager ? "high" : undefined}
      loading={eager ? "eager" : "lazy"}
    />
  );
}
