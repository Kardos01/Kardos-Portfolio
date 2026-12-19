import { useRef, useState, useEffect } from "react";
import type { MouseEvent } from "react";
import Section from "@/components/Section";
import { aboutParagraphs } from "@/data/about";

export default function About() {
  const cardRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  // Start the word-by-word reveal once the card is on screen.
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const spot = spotlightRef.current;
    if (!card || !spot) return;
    const rect = card.getBoundingClientRect();
    spot.style.left = `${e.clientX - rect.left}px`;
    spot.style.top = `${e.clientY - rect.top}px`;
    spot.style.opacity = "1";
  };

  const onMouseLeave = () => {
    if (spotlightRef.current) spotlightRef.current.style.opacity = "0";
  };

  let wordIndex = 0;

  return (
    <Section id="about" index="01 — About" title="About" highlight="Me" maxWidth="max-w-4xl">
      <div className="relative group">
        <div
          className="absolute -inset-0.5 bg-gradient-to-r from-[#22D3EE] via-[#A78BFA] to-[#F472B6] rounded-2xl opacity-0 group-hover:opacity-25 blur-2xl transition-opacity duration-700"
          aria-hidden="true"
        />

        <div
          ref={cardRef}
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
          className={`glass-card rounded-2xl p-6 sm:p-8 md:p-12 relative z-10 overflow-hidden ${active ? "about-active" : ""}`}
        >
          <div ref={spotlightRef} className="about-spotlight" aria-hidden="true" />

          <div className="relative z-10">
            {aboutParagraphs.map((paragraph, pIdx) => {
              const words = paragraph.split(" ");
              return (
                <p
                  key={pIdx}
                  className={`text-base sm:text-lg leading-relaxed ${pIdx < aboutParagraphs.length - 1 ? "mb-5" : ""}`}
                >
                  {words.map((word, wIdx) => {
                    const delay = wordIndex++ * 0.025;
                    return (
                      <span key={wIdx}>
                        <span className="about-word" style={{ animationDelay: `${delay}s` }}>
                          {word}
                        </span>
                        {wIdx < words.length - 1 ? " " : ""}
                      </span>
                    );
                  })}
                </p>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
