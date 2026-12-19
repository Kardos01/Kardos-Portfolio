import { useEffect } from "react";
import { AlertTriangle, ArrowLeft } from "lucide-react";

export default function NotFound() {
  useEffect(() => {
    document.title = "Page not found — Kardos Ahmed";
  }, []);

  return (
    <main className="min-h-screen bg-[#0A0A0F] text-[#F4F4F4] flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="mesh-blob bg-[#22D3EE]/15 w-[420px] h-[420px] -top-24 -left-20" />
        <div className="mesh-blob bg-[#A78BFA]/15 w-[420px] h-[420px] bottom-0 right-0" />
        <div className="mesh-blob bg-[#F472B6]/10 w-[300px] h-[300px] top-1/3 left-1/2 -translate-x-1/2" />
      </div>

      <div className="max-w-xl w-full relative z-10">
        <div className="glass-card rounded-3xl p-8 sm:p-10 md:p-12 text-center animate-glow">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#22D3EE]/20 to-[#A78BFA]/20 border border-[#22D3EE]/30 flex items-center justify-center">
              <AlertTriangle size={28} className="text-[#22D3EE]" aria-hidden="true" />
            </div>
          </div>

          <p className="text-sm uppercase tracking-[0.25em] text-[#9CA0B5] mb-3">Error</p>
          <h1 className="text-6xl sm:text-7xl md:text-8xl font-bold font-montserrat gradient-text mb-4">404</h1>
          <h2 className="text-2xl sm:text-3xl font-semibold mb-4">Page Not Found</h2>
          <p className="text-[#9CA0B5] text-sm sm:text-base leading-relaxed mb-8 max-w-md mx-auto">
            The page you are looking for does not exist, may have been moved, or the URL might be incorrect.
          </p>

          <a
            href={import.meta.env.BASE_URL}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#22D3EE] to-[#A78BFA] text-[#0A0A0F] font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#22D3EE]/30"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Back to portfolio
          </a>

          <p className="mt-6 text-xs text-[#6B7280] break-all">
            Requested path: <span className="text-[#C7C9D9]">{window.location.pathname}</span>
          </p>
        </div>
      </div>
    </main>
  );
}
