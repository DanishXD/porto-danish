import type { Project } from '@/lib/data';

/**
 * Abstract, hand-drawn line icons standing in for real screenshots — we
 * don't have production photography for these projects, and a fabricated
 * "screenshot" would misrepresent the actual product. Swap any of these for
 * a real image by replacing <ProjectVisual variant={project.visual} /> in
 * ProjectCard.tsx with an <Image>/<video> once you have one.
 */
const STROKE = { stroke: 'rgb(var(--color-accent))', strokeWidth: 1.5, fill: 'none' } as const;
const STROKE_DIM = { stroke: 'rgb(var(--color-fg-muted))', strokeWidth: 1, fill: 'none' } as const;

function FeederIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16">
      <circle cx="32" cy="36" r="16" {...STROKE} />
      <path d="M24 32 L32 40 L24 44" {...STROKE} />
      <path d="M40 18 Q44 14 48 18" {...STROKE_DIM} />
      <path d="M42 22 Q45 19 48 22" {...STROKE_DIM} />
    </svg>
  );
}

function LearningIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16">
      <path d="M10 20 L32 12 L54 20 L32 28 Z" {...STROKE} />
      <path d="M10 20 V38 Q32 48 54 38 V20" {...STROKE_DIM} />
      <line x1="32" y1="28" x2="32" y2="42" {...STROKE} />
    </svg>
  );
}

function KaggleIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16">
      <circle cx="16" cy="44" r="4" {...STROKE} />
      <circle cx="32" cy="20" r="4" {...STROKE} />
      <circle cx="48" cy="34" r="4" {...STROKE} />
      <path d="M19 41 L29 23" {...STROKE_DIM} />
      <path d="M35 22 L45 31" {...STROKE_DIM} />
      <path d="M20 44 L44 34" {...STROKE_DIM} />
    </svg>
  );
}

function LogIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16">
      <path d="M32 10 L50 16 V32 Q50 46 32 54 Q14 46 14 32 V16 Z" {...STROKE} />
      <path d="M24 32 L30 38 L41 25" {...STROKE} />
    </svg>
  );
}

function ShadeIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16">
      <circle cx="32" cy="16" r="6" {...STROKE_DIM} />
      {[24, 32, 40, 48].map((y) => (
        <line key={y} x1="12" y1={y} x2="52" y2={y} {...STROKE} />
      ))}
    </svg>
  );
}

const ICONS: Record<Project['visual'], () => JSX.Element> = {
  feeder: FeederIcon,
  learning: LearningIcon,
  kaggle: KaggleIcon,
  log: LogIcon,
  shade: ShadeIcon,
};

export function ProjectVisual({ variant }: { variant: Project['visual'] }) {
  const Icon = ICONS[variant];
  return (
    <div aria-hidden="true" className="flex h-40 items-center justify-center border border-line bg-bg-elevated">
      <div className="relative flex h-28 w-full items-center justify-center bg-[linear-gradient(rgb(var(--line)/0.3)_1px,transparent_1px),linear-gradient(90deg,rgb(var(--line)/0.3)_1px,transparent_1px)] bg-[size:16px_16px]">
        <Icon />
      </div>
    </div>
  );
}
