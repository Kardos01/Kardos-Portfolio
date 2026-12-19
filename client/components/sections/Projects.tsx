import { ArrowUpRight, Check, ExternalLink, Github, Lock } from "lucide-react";
import Section from "@/components/Section";
import { projects } from "@/data/projects";
import { socialLinks } from "@/data/social";

const githubProfile = socialLinks.find((s) => s.key === "github")?.href;

const iconLink =
  "p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#C7C9D9] hover:text-[#22D3EE] transition-colors duration-300";

export default function Projects() {
  return (
    <Section id="projects" index="04 — Projects" title="Featured" highlight="Projects">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, idx) => {
          const isLarge = project.size === "large";
          const accent =
            project.accent === "cyan" ? "from-[#22D3EE] to-[#67E8F9]" : "from-[#A78BFA] to-[#F472B6]";
          const hasLinks = Boolean(project.githubUrl || project.liveUrl);

          return (
            <article
              key={project.title}
              className={`project-card group relative flex flex-col h-full ${isLarge ? "md:col-span-2" : "md:col-span-1"}`}
            >
              <div
                className="absolute -inset-0.5 bg-gradient-to-br from-[#22D3EE] via-[#A78BFA] to-[#F472B6] rounded-2xl opacity-0 group-hover:opacity-40 blur-xl transition-opacity duration-700"
                aria-hidden="true"
              />

              <div className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col h-full relative overflow-hidden">
                <div
                  className={`absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br ${accent} opacity-10 group-hover:opacity-30 blur-3xl transition-opacity duration-500`}
                  aria-hidden="true"
                />

                <div className="flex items-center justify-between mb-4 min-h-[32px]">
                  <span className="flex items-center gap-3">
                    <span
                      className={`text-xs font-mono font-bold bg-gradient-to-r ${accent} bg-clip-text text-transparent`}
                      aria-hidden="true"
                    >
                      / {String(idx + 1).padStart(2, "0")}
                    </span>
                    {project.status && (
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                        {project.status}
                      </span>
                    )}
                  </span>

                  {hasLinks ? (
                    <div className="flex gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} source code on GitHub`}
                          className={iconLink}
                        >
                          <Github size={14} aria-hidden="true" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live demo`}
                          className={iconLink}
                        >
                          <ExternalLink size={14} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-[#9CA0B5] px-2.5 py-1 rounded-full bg-white/5 border border-white/10">
                      <Lock size={11} aria-hidden="true" />
                      {project.internal ? "Internal company system" : "Code available on request"}
                    </span>
                  )}
                </div>

                <h3
                  className={`font-montserrat font-bold text-[#F4F4F4] mb-1 ${isLarge ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}`}
                >
                  {project.title}
                </h3>

                <p className={`bg-gradient-to-r ${accent} bg-clip-text text-transparent text-sm font-medium mb-4`}>
                  {project.tagline}
                </p>

                <p className={`text-sm text-[#9CA0B5] leading-relaxed ${project.highlights ? "mb-4" : "mb-6 flex-grow"}`}>
                  {project.description}
                </p>

                {project.highlights && (
                  <ul className={`grid gap-x-6 gap-y-2 mb-6 flex-grow content-start ${isLarge ? "sm:grid-cols-2" : ""}`}>
                    {project.highlights.map((h) => (
                      <li key={h} className="flex gap-2 text-sm text-[#C7C9D9]">
                        <Check size={15} className="text-[#22D3EE] flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                  {project.tech.map((tech) => (
                    <li
                      key={tech}
                      className="px-3 py-1 bg-white/5 text-[#C7C9D9] rounded-full text-xs font-medium border border-white/10"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#22D3EE] to-[#A78BFA] text-[#0A0A0F] hover:shadow-lg hover:shadow-[#22D3EE]/30 transition-shadow duration-300"
                  >
                    {project.liveLabel ?? "Visit live site"}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {githubProfile && (
        <div className="mt-10 text-center">
          <a
            href={githubProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-card glass-card-hover text-[#F4F4F4] font-semibold group"
          >
            <Github size={18} aria-hidden="true" />
            More on GitHub
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="text-[#22D3EE] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </a>
        </div>
      )}
    </Section>
  );
}
