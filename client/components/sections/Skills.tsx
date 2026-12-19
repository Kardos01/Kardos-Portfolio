import Section from "@/components/Section";
import { skills } from "@/data/skills";

export default function Skills() {
  return (
    <Section id="skills" index="02 — Skills" title="Technical" highlight="Skills">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map(({ category, icon: Icon, items }) => (
          <article
            key={category}
            className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 hover:-translate-y-2 h-full"
          >
            <div className="flex items-center gap-3 mb-5 pb-3 border-b border-white/10">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#22D3EE]/20 to-[#A78BFA]/20 border border-[#22D3EE]/30 flex items-center justify-center">
                <Icon size={18} className="text-[#22D3EE]" aria-hidden="true" />
              </div>
              <h3 className="text-lg sm:text-xl font-montserrat font-bold text-[#F4F4F4]">{category}</h3>
            </div>

            <ul className="flex flex-wrap gap-2">
              {items.map((item) => (
                <li
                  key={item}
                  className="px-3 py-1.5 bg-gradient-to-r from-[#22D3EE]/10 to-[#A78BFA]/10 text-[#C7C9D9] rounded-full text-xs sm:text-sm font-medium border border-white/10 hover:border-[#22D3EE]/50 hover:text-[#22D3EE] transition-colors duration-300"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
