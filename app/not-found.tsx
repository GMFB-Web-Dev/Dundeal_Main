import { Logo } from "@/components/layout/logo";
import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <main className="site-container not-found">
      <Logo />
      <h1 className="heading-section">Page not found</h1>
      <ButtonLink label="Back to home" href="/" />
    </main>
  );
}
