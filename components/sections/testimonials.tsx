import type { SectionBlock } from "@/lib/content/schema";
import { SectionHeading } from "@/components/ui/section-heading";

export function Testimonials({ block }: { block: SectionBlock<"testimonials"> }) {
  if (!block.visible || !block.items.length) return null;

  return (
    <section className="section-space" aria-label={block.heading?.title ?? "Testimonials"}>
      <div className="site-container">
        {block.heading && <SectionHeading {...block.heading} />}
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {block.items.map(({ author, quote, rating }) => (
            <figure className="space-y-4" key={author + quote}>
              {rating && <p className="text-brand" aria-label={rating + " out of 5 stars"}>{"★".repeat(rating)}</p>}
              <blockquote>{quote}</blockquote>
              <figcaption>{author}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
