import { Briefcase, Calendar } from "lucide-react";
import Section from "@/components/Section";
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <Section id="experience" index="03 — Experience" title="Work" highlight="Experience" maxWidth="max-w-4xl">
      <div className="relative">
        <div
          className="absolute left-4 sm:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#22D3EE] via-[#A78BFA] to-transparent"
          aria-hidden="true"
        />
        <ol className="relative space-y-6 sm:space-y-8">

        {experiences.map((exp) => (
          <li key={`${exp.company}-${exp.title}`} className="relative pl-12 sm:pl-16">
            <span
              className="absolute left-2 sm:left-4 top-7 w-5 h-5 rounded-full bg-gradient-to-br from-[#22D3EE] to-[#A78BFA] border-4 border-[#0A0A0F] shadow-lg shadow-[#22D3EE]/50"
              aria-hidden="true"
            />

            <article className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-montserrat font-bold text-[#F4F4F4] mb-1">{exp.title}</h3>
                  <p className="text-[#22D3EE] font-medium text-sm sm:text-base">{exp.company}</p>
                  <p className="flex flex-wrap items-center gap-2 text-[#9CA0B5] text-xs sm:text-sm mt-2">
                    <Calendar size={14} aria-hidden="true" />
                    <span>{exp.period}</span>
                    <span aria-hidden="true">·</span>
                    <span>{exp.location}</span>
                    {exp.current && (
                      <span className="ml-1 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                        Current
                      </span>
                    )}
                  </p>
                </div>

                <div
                  className="hidden sm:flex w-12 h-12 flex-shrink-0 rounded-xl bg-gradient-to-br from-[#22D3EE]/20 to-[#A78BFA]/20 border border-[#22D3EE]/30 items-center justify-center"
                  aria-hidden="true"
                >
                  <Briefcase size={20} className="text-[#22D3EE]" />
                </div>
              </div>

              <ul className="space-y-2 mb-5">
                {exp.highlights.map((point) => (
                  <li key={point} className="flex gap-3 text-sm sm:text-base text-[#C7C9D9] leading-relaxed">
                    <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#22D3EE] flex-shrink-0" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                {exp.tech.map((t) => (
                  <li key={t} className="px-2.5 py-1 bg-white/5 text-[#C7C9D9] rounded-full text-xs font-medium border border-white/10">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
        </ol>
      </div>
    </Section>
  );
}
