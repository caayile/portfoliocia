export function Wave({ className = "", fill }: { className?: string; fill?: string }) {
  return (
    <div className={`wave-wrap ${className}`} aria-hidden>
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="block h-[70px] w-full sm:h-[90px]">
        <path
          fill={fill || "var(--theme-paper)"}
          d="M0,48 C180,90 360,8 540,48 C720,88 900,12 1080,48 C1260,84 1380,24 1440,40 L1440,90 L0,90 Z"
        />
      </svg>
    </div>
  );
}

export function WaveTop({ className = "", fill }: { className?: string; fill?: string }) {
  return (
    <div className={`wave-wrap ${className}`} aria-hidden>
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="block h-[70px] w-full sm:h-[90px]">
        <path
          fill={fill || "var(--theme-footer)"}
          d="M0,42 C200,8 380,80 560,42 C740,4 920,78 1100,42 C1280,6 1380,60 1440,48 L1440,0 L0,0 Z"
        />
      </svg>
    </div>
  );
}
