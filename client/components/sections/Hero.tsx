import { lazy, Suspense } from "react";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { personalInfo, resumeUrl } from "@/data/personal";
import { stats } from "@/data/stats";
import { useTypewriter } from "@/hooks/useTypewriter";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

// The 3D scene (three.js + model) is large, so it loads after the page text.
const ComputersCanvas = lazy(() => import("@/components/hero/ComputersCanvas"));

function CanvasFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center" aria-hidden="true">
      <span className="spinner" />
    </div>
  );
}

export default function Hero({ onNavigate }: { onNavigate: (id: string) => void }) {
  const reducedMotion = usePrefersReducedMotion();
  const typed = useTypewriter(personalInfo.typingTitles, { enabled: !reducedMotion });

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative min-h-screen w-full overflow-hidden z-10 pt-28 pb-28 md:pb-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
        <div className="w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#22D3EE]/10 to-[#A78BFA]/10 blur-3xl animate-pulse-glow" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center">
        <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="w-full lg:w-[42%] flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="mb-6 bg-gradient-to-r from-[#22D3EE] via-[#A78BFA] to-[#F472B6] p-0.5 rounded-full animate-glow">
              <div className="bg-[#0A0A0F] rounded-full px-4 py-2 flex items-center gap-2">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-[#F4F4F4] text-xs sm:text-sm font-medium">
                  {personalInfo.availability}
                </span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-montserrat font-bold leading-tight tracking-tight">
              <span className="text-white">Hi, I&apos;m </span>
              <span className="gradient-text">{personalInfo.shortName}</span>
            </h1>

            <p className="mt-4 text-xl sm:text-2xl md:text-3xl text-[#C7C9D9] font-medium min-h-[2.5rem]">
              <span className="sr-only">{personalInfo.role}</span>
              <span aria-hidden="true">
                <span className="text-[#22D3EE]">{typed}</span>
                <span className="typing-cursor" />
              </span>
            </p>

            <p className="mt-4 flex items-center gap-1.5 text-sm text-[#9CA0B5]">
              <MapPin size={14} className="text-[#22D3EE]" aria-hidden="true" />
              {personalInfo.location}
            </p>
          </div>

          <div className="w-full lg:w-[58%] h-[300px] sm:h-[400px] md:h-[500px] lg:h-[560px]">
            <Suspense fallback={<CanvasFallback />}>
              <ComputersCanvas />
            </Suspense>
          </div>
        </div>

        <div className="w-full mt-8 flex flex-col items-center text-center">
          <p className="text-base sm:text-lg text-[#9CA0B5] max-w-3xl leading-relaxed">
            {personalInfo.heroDescription}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto">
            <button
              onClick={() => onNavigate("projects")}
              className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-[#22D3EE] to-[#A78BFA] text-[#0A0A0F] rounded-xl font-semibold hover:shadow-xl hover:shadow-[#22D3EE]/40 transition-all duration-300 hover:scale-105 group flex items-center justify-center gap-2"
            >
              View My Work
              <ArrowRight size={18} aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-300" />
            </button>

            <button
              onClick={() => onNavigate("contact")}
              className="w-full sm:w-auto px-8 py-3 glass-card glass-card-hover text-[#F4F4F4] rounded-xl font-semibold flex items-center justify-center gap-2"
            >
              Get In Touch
            </button>

            <a
              href={resumeUrl}
              download
              className="w-full sm:w-auto px-6 py-3 text-[#C7C9D9] hover:text-[#22D3EE] rounded-xl font-semibold transition-colors duration-300 flex items-center justify-center gap-2"
            >
              <Download size={18} aria-hidden="true" />
              Download CV
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl w-full">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-card rounded-2xl p-4 text-center hover:scale-105 transition-transform duration-300 flex flex-col-reverse"
              >
                <dt className="text-xs text-[#9CA0B5] mt-1">{stat.label}</dt>
                <dd className="text-2xl sm:text-3xl font-bold gradient-text font-montserrat">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex">
        <button onClick={() => onNavigate("about")} aria-label="Scroll to About section">
          <span className="w-[34px] h-[60px] rounded-3xl border-2 border-[#A78BFA] flex justify-center items-start p-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#22D3EE] animate-bounce" />
          </span>
        </button>
      </div>
    </section>
  );
}
