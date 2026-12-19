import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Download, Menu, Sparkles, X } from "lucide-react";
import { navLinks } from "@/data/nav";
import { personalInfo, resumeUrl } from "@/data/personal";
import SocialLinks from "@/components/SocialLinks";

type IndicatorStyle = { left: number; width: number; opacity: number };
const HIDDEN: IndicatorStyle = { left: 0, width: 0, opacity: 0 };

type NavbarProps = {
  activeSection: string;
  isScrolled: boolean;
  onNavigate: (id: string) => void;
};

export default function Navbar({ activeSection, isScrolled, onNavigate }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [indicator, setIndicator] = useState<IndicatorStyle>(HIDDEN);
  const [hover, setHover] = useState<IndicatorStyle>(HIDDEN);
  const navRef = useRef<HTMLUListElement>(null);
  const linkRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const toggleRef = useRef<HTMLButtonElement>(null);

  const measure = (id: string): IndicatorStyle => {
    const btn = linkRefs.current[id];
    const container = navRef.current;
    if (!btn || !container) return HIDDEN;
    const c = container.getBoundingClientRect();
    const b = btn.getBoundingClientRect();
    return { left: b.left - c.left, width: b.width, opacity: 1 };
  };

  useLayoutEffect(() => {
    const update = () => setIndicator(measure(activeSection));
    update();
    // Web fonts change link widths once they load.
    document.fonts?.ready.then(update);
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [activeSection]);

  // Lock page scroll and allow Escape to close while the mobile menu is open.
  useEffect(() => {
    if (!isMenuOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isMenuOpen]);

  const go = (id: string) => {
    setIsMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? "py-2" : "py-3"}`}
      >
        <nav
          aria-label="Primary"
          className={`max-w-6xl mx-3 sm:mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between relative z-20 transition-all duration-500 ${
            isScrolled ? "glass-strong rounded-2xl py-3 mt-2" : "py-4 bg-transparent"
          }`}
        >
          <button
            onClick={() => go("top")}
            className="text-2xl font-bold font-montserrat gradient-text"
            aria-label={`${personalInfo.name} — back to top`}
          >
            {personalInfo.shortName}
            <span className="text-[#22D3EE]">.</span>
          </button>

          <ul
            ref={navRef}
            onMouseLeave={() => setHover((h) => ({ ...h, opacity: 0 }))}
            className="hidden md:flex gap-7 lg:gap-8 items-center relative"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <button
                    ref={(el) => {
                      linkRefs.current[link.id] = el;
                    }}
                    onClick={() => go(link.id)}
                    onMouseEnter={() => setHover(measure(link.id))}
                    aria-current={isActive ? "location" : undefined}
                    className="relative font-medium text-sm py-1"
                  >
                    <span
                      className={`transition-colors duration-300 ${
                        isActive ? "gradient-text font-semibold" : "text-[#C7C9D9] hover:text-[#22D3EE]"
                      }`}
                    >
                      {link.label}
                    </span>
                  </button>
                </li>
              );
            })}
            <span className="nav-hover-indicator" style={hover} aria-hidden="true" />
            <span className="nav-indicator" style={indicator} aria-hidden="true" />
          </ul>

          <a
            href={resumeUrl}
            download
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#22D3EE] to-[#A78BFA] text-[#0A0A0F] hover:shadow-lg hover:shadow-[#22D3EE]/30 transition-shadow duration-300"
          >
            <Download size={15} aria-hidden="true" />
            Resume
          </a>

          <button
            ref={toggleRef}
            className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-xl glass-card text-[#22D3EE]"
            onClick={() => setIsMenuOpen((o) => !o)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <span className="relative w-5 h-5">
              <Menu
                size={20}
                aria-hidden="true"
                className={`absolute inset-0 transition-all duration-300 ${isMenuOpen ? "opacity-0 rotate-90" : "opacity-100"}`}
              />
              <X
                size={20}
                aria-hidden="true"
                className={`absolute inset-0 transition-all duration-300 ${isMenuOpen ? "opacity-100" : "opacity-0 -rotate-90"}`}
              />
            </span>
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`md:hidden fixed inset-0 z-40 transition-[opacity,visibility] duration-500 ${
          isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none invisible"
        }`}
        aria-hidden={!isMenuOpen}
      >
        <div className="absolute inset-0 bg-[#0A0A0F]/90 backdrop-blur-2xl" onClick={() => setIsMenuOpen(false)} />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-72 h-72 bg-[#22D3EE] rounded-full opacity-15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-60 h-60 bg-[#A78BFA] rounded-full opacity-10 blur-3xl pointer-events-none" />

        <div className="relative h-full flex flex-col items-center justify-center px-6">
          <div className="w-full max-w-sm">
            <div className="flex justify-center mb-8">
              <div className="bg-gradient-to-r from-[#22D3EE] to-[#A78BFA] p-0.5 rounded-full">
                <div className="bg-[#0A0A0F] rounded-full px-4 py-1.5 flex items-center gap-2">
                  <Sparkles size={12} className="text-[#22D3EE]" aria-hidden="true" />
                  <span className="gradient-text text-xs font-semibold uppercase tracking-wider">Navigation</span>
                </div>
              </div>
            </div>

            <ul className="space-y-3">
              {navLinks.map((link, idx) => {
                const Icon = link.icon;
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <button
                      onClick={() => go(link.id)}
                      aria-current={isActive ? "location" : undefined}
                      tabIndex={isMenuOpen ? 0 : -1}
                      className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl border transition-all duration-300 group ${
                        isActive
                          ? "bg-gradient-to-r from-[#22D3EE]/15 to-[#A78BFA]/15 border-[#22D3EE] shadow-lg shadow-[#22D3EE]/20"
                          : "glass-card glass-card-hover"
                      }`}
                      style={{
                        animation: isMenuOpen ? `stagger-in 0.4s ease-out ${idx * 0.06}s backwards` : undefined,
                      }}
                    >
                      <span
                        className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          isActive
                            ? "bg-gradient-to-br from-[#22D3EE] to-[#A78BFA] text-[#0A0A0F]"
                            : "bg-[#22D3EE]/10 text-[#22D3EE]"
                        }`}
                      >
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <span
                        className={`font-medium text-base flex-grow text-left ${
                          isActive ? "gradient-text font-semibold" : "text-[#F4F4F4]"
                        }`}
                      >
                        {link.label}
                      </span>
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className={isActive ? "text-[#22D3EE]" : "text-[#22D3EE]/40"}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>

            <a
              href={resumeUrl}
              download
              tabIndex={isMenuOpen ? 0 : -1}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl font-semibold bg-gradient-to-r from-[#22D3EE] to-[#A78BFA] text-[#0A0A0F]"
            >
              <Download size={16} aria-hidden="true" />
              Download Resume
            </a>

            <div className="mt-8 pt-6 border-t border-white/10">
              <SocialLinks
                size={18}
                className="flex justify-center gap-3"
                itemClassName="p-2.5 rounded-xl glass-card glass-card-hover text-[#22D3EE]"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
