/** Decorative animated background: colour blobs, aurora streaks and a faint grid. */
export default function Background() {
  return (
    <div aria-hidden="true">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="mesh-blob bg-[#22D3EE]/20 w-[600px] h-[600px] -top-40 -right-40" />
        <div
          className="mesh-blob bg-[#A78BFA]/20 w-[700px] h-[700px] top-1/3 -left-60"
          style={{ animationDelay: "5s" }}
        />
        <div
          className="mesh-blob bg-[#F472B6]/10 w-[500px] h-[500px] bottom-0 right-1/4"
          style={{ animationDelay: "10s" }}
        />

        <div className="aurora bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent top-[20%] left-[20%]" />
        <div
          className="aurora bg-gradient-to-r from-transparent via-[#A78BFA] to-transparent top-[60%] left-[40%]"
          style={{ animationDelay: "6s" }}
        />

        <svg className="absolute inset-0 w-full h-full opacity-[0.04]">
          <defs>
            <pattern id="bg-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#22D3EE" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#bg-grid)" />
        </svg>
      </div>

      <div className="noise-overlay" />
    </div>
  );
}
