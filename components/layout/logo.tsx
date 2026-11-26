import Image from "next/image";
import Link from "next/link";

export function Logo({ eager = false }: { eager?: boolean }) {
  return (
    <Link href="/" className="logo-link" aria-label="Dundeal Building home">
      <Image
        src="/brand/dundeal-logo.png"
        width={640}
        height={232}
        alt=""
        sizes="(max-width: 48rem) 152px, 190px"
        loading={eager ? "eager" : "lazy"}
      />
    </Link>
  );
}
