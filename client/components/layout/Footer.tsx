import { ArrowUp } from "lucide-react";
import { personalInfo } from "@/data/personal";

export default function Footer({ onBackToTop }: { onBackToTop: () => void }) {
  return (
    <footer className="border-t border-white/5 py-8 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#9CA0B5]">
        <p>
          © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </p>

        <p className="flex items-center gap-2">
          <span>Built with React, TypeScript &amp; Three.js</span>
        </p>

        <button
          onClick={onBackToTop}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg glass-card glass-card-hover text-[#C7C9D9] hover:text-[#22D3EE]"
        >
          <ArrowUp size={14} aria-hidden="true" />
          Back to top
        </button>
      </div>
    </footer>
  );
}
