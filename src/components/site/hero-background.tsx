export function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-[oklch(0.16_0.045_265)]" />

      <svg
        className="absolute inset-0 h-full w-full opacity-[0.035]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
      </svg>

      <div className="hero-float absolute -right-24 top-0 h-[32rem] w-[32rem] rounded-full bg-gold/10 blur-3xl" />
      <div className="hero-float-delayed absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-gold/5 blur-3xl" />
      <div className="hero-float absolute right-1/3 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-white/[0.02] blur-2xl" />

      <svg
        className="hero-spin-slow absolute -right-16 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 opacity-[0.06]"
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="200"
          cy="200"
          r="180"
          stroke="currentColor"
          strokeWidth="0.75"
          className="text-gold"
        />
        <circle
          cx="200"
          cy="200"
          r="140"
          stroke="currentColor"
          strokeWidth="0.5"
          className="text-gold"
        />
        <circle
          cx="200"
          cy="200"
          r="100"
          stroke="currentColor"
          strokeWidth="0.5"
          className="text-white"
        />
        <line
          x1="200"
          y1="20"
          x2="200"
          y2="380"
          stroke="currentColor"
          strokeWidth="0.5"
          className="text-gold"
        />
        <line
          x1="20"
          y1="200"
          x2="380"
          y2="200"
          stroke="currentColor"
          strokeWidth="0.5"
          className="text-gold"
        />
      </svg>

      <svg
        className="absolute -left-8 bottom-12 h-48 w-48 opacity-[0.08]"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M60 8 L60 112 M8 60 L112 60 M30 30 L90 90 M90 30 L30 90"
          stroke="currentColor"
          strokeWidth="0.75"
          className="text-gold"
        />
        <rect
          x="20"
          y="20"
          width="80"
          height="80"
          stroke="currentColor"
          strokeWidth="0.75"
          className="text-gold"
        />
      </svg>

      <div className="absolute left-8 top-8 h-16 w-16 border-l border-t border-gold/20" />
      <div className="absolute right-8 top-8 h-16 w-16 border-r border-t border-gold/20" />
      <div className="absolute bottom-8 left-8 h-16 w-16 border-b border-l border-gold/20" />
      <div className="absolute bottom-8 right-8 h-16 w-16 border-b border-r border-gold/20" />

      <div className="absolute left-0 top-1/4 h-px w-1/3 bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute bottom-1/3 right-0 h-px w-1/4 bg-gradient-to-l from-transparent via-gold/15 to-transparent" />

      <svg
        className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 opacity-[0.04]"
        preserveAspectRatio="none"
      >
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="100%"
          stroke="white"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
