export function SectionHeading({
  eyebrow,
  title,
  align = "left",
  italic = false,
  line = true,
  uppercase = true,
}: {
  eyebrow: string;
  title: string;
  align?: "left" | "right";
  italic?: boolean;
  line?: boolean;
  uppercase?: boolean;
}) {
  return (
    <div className={"section-heading " + (align === "right" ? "section-heading--right" : "")}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={italic ? "heading-italic" : "heading-section" + (uppercase ? " uppercase" : "")}>{title}</h2>
      {line && <span className="heading-rule" aria-hidden="true" />}
    </div>
  );
}
