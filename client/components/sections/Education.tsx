import type { LucideIcon } from "lucide-react";
import { Award, Calendar, CheckCircle2, GraduationCap, Languages as LanguagesIcon } from "lucide-react";
import Section from "@/components/Section";
import { certifications, education } from "@/data/education";
import { languages } from "@/data/languages";

const cardClass = "glass-card glass-card-hover rounded-2xl p-6 sm:p-8 md:p-10 hover:-translate-y-2 h-full";

function CardHeading({ icon: Icon, title, tone }: { icon: LucideIcon; title: string; tone: "cyan" | "violet" }) {
  const box =
    tone === "cyan"
      ? "from-[#22D3EE]/20 to-[#A78BFA]/20 border-[#22D3EE]/30 text-[#22D3EE]"
      : "from-[#A78BFA]/20 to-[#F472B6]/20 border-[#A78BFA]/30 text-[#A78BFA]";
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br border flex items-center justify-center ${box}`}>
        <Icon size={22} aria-hidden="true" />
      </div>
      <h3 className="text-xl sm:text-2xl font-montserrat font-bold gradient-text">{title}</h3>
    </div>
  );
}

export default function Education() {
  return (
    <Section id="education" index="05 — Education" title="Education" highlight="& Certifications" maxWidth="max-w-5xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
        <article className={cardClass}>
          <CardHeading icon={GraduationCap} title="Education" tone="cyan" />
          <p className="text-[#F4F4F4] font-semibold mb-2 text-lg">{education.degree}</p>
          <p className="text-[#C7C9D9] mb-2 text-sm sm:text-base">{education.university}</p>
          <p className="flex items-center gap-2 text-[#9CA0B5] text-sm mt-3">
            <Calendar size={14} aria-hidden="true" />
            <span>{education.period}</span>
          </p>
          <p className="text-[#9CA0B5] text-sm mt-4 leading-relaxed">
            <span className="text-[#C7C9D9] font-medium">Relevant coursework:</span> {education.coursework}
          </p>
        </article>

        <article className={cardClass}>
          <CardHeading icon={Award} title="Certifications" tone="violet" />
          <ul className="space-y-4">
            {certifications.map((cert) => (
              <li key={cert.title} className="flex items-start gap-3">
                <CheckCircle2
                  size={16}
                  aria-hidden="true"
                  className={`mt-1 flex-shrink-0 ${cert.accent === "cyan" ? "text-[#22D3EE]" : "text-[#A78BFA]"}`}
                />
                <div>
                  <p className="text-[#F4F4F4] font-semibold">{cert.title}</p>
                  <p className="text-[#9CA0B5] text-sm">{cert.period}</p>
                </div>
              </li>
            ))}
          </ul>
        </article>
      </div>

      <article className={cardClass}>
        <CardHeading icon={LanguagesIcon} title="Languages" tone="cyan" />
        <ul className="flex flex-wrap gap-3">
          {languages.map((language) => (
            <li
              key={language}
              className="px-4 py-2 rounded-full bg-gradient-to-r from-[#22D3EE]/10 to-[#A78BFA]/10 text-[#C7C9D9] text-sm sm:text-base font-medium border border-white/10"
            >
              {language}
            </li>
          ))}
        </ul>
      </article>
    </Section>
  );
}
