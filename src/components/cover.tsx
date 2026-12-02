import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

function Signature({ index }: { index: number }) {
  const common = "h-10 w-10 shrink-0 text-fg";
  if (index === 0) {
    return (
      <svg viewBox="0 0 40 40" className={common} fill="none" aria-hidden>
        <rect x="0.5" y="0.5" width="17" height="17" stroke="currentColor" strokeOpacity="0.4" />
        <rect x="22" y="0" width="18" height="18" fill="currentColor" />
        <rect x="0.5" y="22.5" width="39" height="17" stroke="currentColor" strokeOpacity="0.28" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 40 40" className={common} fill="none" aria-hidden>
        <path d="M2 8h36M2 18h22M2 28h32M2 36h12" stroke="currentColor" strokeOpacity="0.7" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 40 40" className={common} fill="none" aria-hidden>
        <circle cx="20" cy="20" r="16" stroke="currentColor" strokeOpacity="0.28" />
        <circle cx="20" cy="20" r="9" stroke="currentColor" strokeOpacity="0.55" />
        <circle cx="20" cy="20" r="2.5" fill="currentColor" />
      </svg>
    );
  }
  if (index === 3) {
    return (
      <svg viewBox="0 0 40 40" className={common} fill="none" aria-hidden>
        <path d="M6 34 34 6M14 34 34 14" stroke="currentColor" strokeOpacity="0.55" />
      </svg>
    );
  }
  if (index === 4) {
    return (
      <svg viewBox="0 0 40 40" className={common} aria-hidden>
        <circle cx="8" cy="8" r="2" fill="currentColor" />
        <circle cx="20" cy="8" r="2" fill="currentColor" fillOpacity="0.4" />
        <circle cx="32" cy="8" r="2" fill="currentColor" fillOpacity="0.2" />
        <circle cx="8" cy="20" r="2" fill="currentColor" fillOpacity="0.4" />
        <circle cx="20" cy="20" r="2" fill="currentColor" />
        <circle cx="32" cy="20" r="2" fill="currentColor" fillOpacity="0.4" />
        <circle cx="8" cy="32" r="2" fill="currentColor" fillOpacity="0.2" />
        <circle cx="20" cy="32" r="2" fill="currentColor" fillOpacity="0.4" />
        <circle cx="32" cy="32" r="2" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" className={common} fill="none" aria-hidden>
      <path d="M4 20h32M20 4v32" stroke="currentColor" strokeOpacity="0.3" />
      <rect x="14" y="14" width="12" height="12" fill="currentColor" />
    </svg>
  );
}

function Wash({ index }: { index: number }) {
  let mark: ReactNode = null;
  if (index === 0) {
    mark = <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full border border-fg/10" />;
  } else if (index === 1) {
    mark = <div className="absolute inset-y-0 right-0 w-1/3 border-l border-fg/10" />;
  } else if (index === 2) {
    mark = <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full border border-fg/10" />;
  } else if (index === 3) {
    mark = <div className="absolute left-0 top-0 h-full w-px bg-fg/10" />;
  } else if (index === 4) {
    mark = <div className="absolute bottom-0 left-0 right-0 h-px bg-fg/15" />;
  } else {
    mark = <div className="absolute right-6 top-0 h-full w-px bg-fg/10" />;
  }
  return <div className="pointer-events-none absolute inset-0">{mark}</div>;
}

export function Cover({
  variant,
  label,
  kicker = "Brief",
  meta,
  heading = false,
  className,
}: {
  variant: number;
  label: string;
  kicker?: string;
  meta?: string;
  heading?: boolean;
  className?: string;
}) {
  const index = ((variant % 6) + 6) % 6;
  const Title = heading ? "h1" : "p";

  return (
    <div className={cn("relative flex min-h-44 flex-col justify-between gap-8 overflow-hidden bg-surface-2 p-5", className)}>
      <Wash index={index} />
      <div className="relative flex items-start justify-between gap-4">
        <p className="text-xs uppercase tracking-widest text-faint">{kicker}</p>
        <Signature index={index} />
      </div>
      <div className="relative">
        <div className="mb-3 h-px w-8 bg-fg/50" />
        <Title
          className={cn(
            "max-w-2xl text-balance font-serif leading-none tracking-tight text-fg",
            heading ? "text-4xl md:text-5xl" : "text-2xl",
          )}
        >
          {label}
        </Title>
        {meta ? <p className="mt-3 text-sm text-muted">{meta}</p> : null}
      </div>
    </div>
  );
}
