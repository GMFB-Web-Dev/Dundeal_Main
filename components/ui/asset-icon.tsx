import Image from "next/image";

type IconName = "arrow" | "chevron-down" | "previous" | "next" | "value" | "email" | "phone" | "location" | "facebook";

const sizes: Record<IconName, number> = {
  arrow: 22, "chevron-down": 22, previous: 26, next: 26, value: 48,
  email: 56, phone: 56, location: 56, facebook: 36,
};

export function AssetIcon({ name, className }: { name: IconName; className?: string }) {
  const size = sizes[name];
  const eager = name === "previous" || name === "next" || name === "chevron-down";
  return <Image loading={eager ? "eager" : "lazy"} className={className} src={"/icons/" + name + ".svg"} width={size} height={size} alt="" unoptimized />;
}
