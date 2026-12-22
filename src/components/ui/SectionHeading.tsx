import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
  as?: "h1" | "h2";
};

export default function SectionHeading({
  id,
  title,
  subtitle,
  children,
  as: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="prose-cap">
        <Heading
          id={id}
          className="font-serif text-[clamp(1.9rem,3.4vw,2.75rem)] font-black leading-tight tracking-[-0.03em] text-balance"
        >
          {title}
        </Heading>
        {subtitle ? (
          <p className="mt-2 text-sm leading-7 text-muted text-pretty sm:text-base">
            {subtitle}
          </p>
        ) : null}
      </div>
      {children}
    </div>
  );
}
