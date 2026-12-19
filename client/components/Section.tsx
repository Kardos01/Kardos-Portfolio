import type { ReactNode } from "react";
import { useReveal } from "@/hooks/useReveal";

type SectionProps = {
  id: string;
  index: string;
  title: string;
  highlight: string;
  subtitle?: ReactNode;
  maxWidth?: string;
  children: ReactNode;
};

export default function Section({
  id,
  index,
  title,
  highlight,
  subtitle,
  maxWidth = "max-w-6xl",
  children,
}: SectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id={id}
      data-section={id}
      aria-labelledby={`${id}-title`}
      className={`reveal ${visible ? "is-visible" : ""} scroll-mt-16 py-20 sm:py-24 px-4 sm:px-6 lg:px-8 relative z-10`}
    >
      <div className={`${maxWidth} mx-auto`}>
        <header className="text-center mb-12 sm:mb-16">
          <p className="section-eyebrow mb-3">{index}</p>
          <h2
            id={`${id}-title`}
            className="text-3xl sm:text-4xl md:text-5xl font-montserrat font-bold"
          >
            {title} <span className="gradient-text">{highlight}</span>
          </h2>
          {subtitle && (
            <div className="mt-4 text-[#9CA0B5] max-w-xl mx-auto">{subtitle}</div>
          )}
        </header>

        {children}
      </div>
    </section>
  );
}
