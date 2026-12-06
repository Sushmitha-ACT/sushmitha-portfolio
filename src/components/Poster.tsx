import type { ReactNode } from 'react';
import { profile, type Palette, type Project } from '../data/portfolio';

/**
 * Generated "key art" for thumbnails — layered gradients, light falloff and a motif.
 */
export function PosterBackdrop({ palette, children, className = '' }: { palette: Palette; children?: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${palette.via} 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-40 blur-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}55, transparent)` }}
      />
      <div aria-hidden className="absolute inset-0 opacity-[0.16] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />
      {children}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
    </div>
  );
}

/** Motif illustrations for each Project card & modal. */
export function ProjectArt({ project, className = '' }: { project: Project; className?: string }) {
  const a = project.palette.accent;
  return (
    <PosterBackdrop palette={project.palette} className={className}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id={`g-${project.id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={a} stopOpacity="0.5" />
            <stop offset="100%" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="290" cy="120" r="130" fill={`url(#g-${project.id})`} />
        {project.motif === 'marketplace' && (
          <g fill="none" stroke={a}>
            <circle cx="290" cy="125" r="74" strokeOpacity="0.3" strokeDasharray="6 6" strokeWidth="1.5" />
            <circle cx="290" cy="125" r="44" strokeOpacity="0.55" strokeWidth="1.8" />
            <path d="M290 88 c-14 0-24 10-24 24 c0 18 24 44 24 44 s24-26 24-44 c0-14-10-24-24-24z" strokeWidth="2" />
            <circle cx="290" cy="112" r="7" fill={a} fillOpacity="0.7" />
          </g>
        )}
        {project.motif === 'hotel' && (
          <g fill="none" stroke={a}>
            <rect x="218" y="64" width="136" height="122" rx="10" strokeWidth="2" strokeOpacity="0.8" />
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => (
                <rect key={`${r}-${c}`} x={236 + c * 36} y={82 + r * 28} width="22" height="16" rx="3" strokeOpacity={0.4 + c * 0.15} />
              )),
            )}
            <rect x="272" y="158" width="28" height="28" rx="3" fill={a} fillOpacity="0.22" />
          </g>
        )}
        {project.motif === 'shop' && (
          <g fill="none" stroke={a}>
            <path d="M226 96 h120 l-14 78 h-92 z" strokeWidth="2" strokeOpacity="0.85" />
            <path d="M254 96 v-12 c0-18 64-18 64 0 v12" strokeWidth="2" strokeOpacity="0.7" />
            <circle cx="256" cy="196" r="10" fill={a} fillOpacity="0.7" />
            <circle cx="316" cy="196" r="10" fill={a} fillOpacity="0.7" />
          </g>
        )}
        {project.motif === 'sign' && (
          <g fill="none" stroke={a}>
            <rect x="214" y="64" width="144" height="96" rx="14" strokeOpacity="0.6" strokeWidth="1.8" />
            <path d="M236 122 c18-26 32-26 48 0 c16 26 30 26 48 0" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="236" cy="122" r="5" fill={a} />
            <circle cx="284" cy="122" r="5" fill={a} fillOpacity="0.7" />
            <circle cx="332" cy="122" r="5" fill={a} />
          </g>
        )}
        {project.motif === 'sentiment' && (
          <g fill="none" stroke={a}>
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={208} y={64 + i * 28} width={140 - i * 18} height="16" rx="8" strokeOpacity={0.35 + i * 0.16} fill={a} fillOpacity={0.08 + i * 0.05} />
            ))}
          </g>
        )}
        {project.motif === 'housing' && (
          <g fill="none" stroke={a}>
            <path d="M220 132 L286 76 L352 132 V190 H220 Z" strokeWidth="2" strokeOpacity="0.85" />
            <rect x="270" y="142" width="32" height="48" rx="4" strokeOpacity="0.65" />
            <path d="M210 212 L254 188 L296 196 L358 164" strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.7" />
          </g>
        )}
        {project.motif === 'academic' && (
          <g fill="none" stroke={a}>
            {[44, 78, 62, 98, 86].map((h, i) => (
              <rect key={i} x={210 + i * 28} y={170 - h} width="18" height={h} rx="4" strokeWidth="1.6" fill={a} fillOpacity={0.14 + i * 0.06} />
            ))}
          </g>
        )}
        {project.motif === 'sales' && (
          <g fill="none" stroke={a}>
            <path d="M204 176 L246 142 L286 154 L326 98 L364 114" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            {[
              [204, 176],
              [246, 142],
              [286, 154],
              [326, 98],
              [364, 114],
            ].map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" fill={a} />
            ))}
          </g>
        )}
      </svg>
    </PosterBackdrop>
  );
}

/** Personal studio brand mark used in the navbar and footer. */
export function SeriesMark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="flex h-7 w-7 items-center justify-center rounded-md border border-crimson-2/40 bg-crimson/20 font-display text-base leading-none tracking-wider text-bone">
        {profile.monogram}
      </span>
      <span className="font-sans text-[0.62em] font-bold tracking-[0.28em] text-mist">SERIES</span>
    </span>
  );
}
