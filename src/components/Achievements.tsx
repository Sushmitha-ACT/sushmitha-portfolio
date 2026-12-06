import { useRef } from 'react';
import { motion } from 'framer-motion';
import { achievements, certifications } from '../data/portfolio';
import { EASE, SectionHeading, Tilt } from './fx';
import { RailButtons } from './Rail';

function Laurel({ side }: { side: 'l' | 'r' }) {
  return (
    <svg viewBox="0 0 30 64" className={`h-14 w-auto text-[#d9b46a] ${side === 'r' ? '-scale-x-100' : ''}`} aria-hidden>
      <path d="M26 62C10 52 4 36 8 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      {[10, 18, 26, 34, 42, 50].map((y, i) => (
        <ellipse key={y} cx={i < 2 ? 9 : 8 + i * 1.6} cy={y} rx="5" ry="2.2" fill="currentColor" opacity="0.85" transform={`rotate(-40 ${8 + i * 1.6} ${y})`} />
      ))}
    </svg>
  );
}

export default function Achievements() {
  const rail = useRef<HTMLDivElement>(null);
  const issuers = Array.from(new Set(certifications.map((c) => c.issuer)));

  return (
    <>
      <SectionHeading kicker="Recognitions &amp; Hackathons" title="Achievements &amp; Certifications" />

      <div className="gutter grid gap-5 sm:grid-cols-2 lg:grid-cols-3 [perspective:1400px]">
        {achievements.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 40, rotateX: 14 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.85, delay: i * 0.08, ease: EASE }}
          >
            <Tilt max={7} className="group h-full rounded-2xl">
              <article
                className={`relative flex h-full min-h-[290px] flex-col items-center overflow-hidden rounded-2xl px-6 pb-7 pt-8 text-center transition duration-500 ${
                  a.isAward
                    ? 'bg-[radial-gradient(120%_80%_at_50%_0%,#2a1f10,#0d0b08_60%,#07080d)] ring-1 ring-[#d9b46a]/20 group-hover:ring-[#d9b46a]/60'
                    : 'bg-[radial-gradient(120%_80%_at_50%_0%,#161826,#0b0d14_60%,#07080d)] ring-1 ring-white/10 group-hover:ring-white/30'
                }`}
              >
                <div
                  aria-hidden
                  className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent ${
                    a.isAward ? 'via-[#d9b46a]/70' : 'via-crimson-2/50'
                  }`}
                />
                {a.isAward ? (
                  <>
                    <div aria-hidden className="absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[#d9b46a]/10 blur-3xl transition duration-700 group-hover:bg-[#d9b46a]/25" />
                    <div className="relative flex items-center gap-1">
                      <Laurel side="l" />
                      <div className="px-2">
                        <p className="text-[10px] font-bold uppercase leading-tight tracking-[0.22em] text-[#d9b46a]">{a.laurel}</p>
                      </div>
                      <Laurel side="r" />
                    </div>
                  </>
                ) : (
                  <div className="relative">
                    <span className="inline-flex items-center rounded-full border border-white/20 bg-white/[0.05] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-mist">
                      {a.laurel}
                    </span>
                  </div>
                )}
                <h3 className="relative mt-5 font-display text-[2.1rem] leading-[0.94] tracking-wide text-bone">{a.title}</h3>
                <p className={`relative mt-2 text-xs font-semibold uppercase tracking-[0.2em] ${a.isAward ? 'text-[#d9b46a]' : 'text-crimson-2'}`}>
                  {a.org}
                </p>
                <p className="relative mt-4 text-[13px] leading-relaxed text-bone/75">{a.detail}</p>
                <span className="relative mt-auto pt-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-mist">
                  {a.tag}
                </span>
              </article>
            </Tilt>
          </motion.div>
        ))}
      </div>

      {/* certifications rail */}
      <div className="mt-16">
        <div className="gutter mb-2 flex flex-wrap items-end justify-between gap-2">
          <h3 className="font-sans text-lg font-semibold text-bone sm:text-2xl">
            Certifications <span className="text-mist">· {certifications.length} credentials</span>
          </h3>
          <p className="text-xs text-smoke">{issuers.join(' · ')}</p>
        </div>
        <div className="group/rail relative">
          <div ref={rail} className="rail gutter flex snap-x gap-3 overflow-x-auto py-5">
            {certifications.map((c, i) => {
              const inner = (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-crimson-2">{c.issuer}</span>
                    {c.badge ? (
                      <span className="rounded-full bg-[#d9b46a]/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#d9b46a] ring-1 ring-[#d9b46a]/30">
                        {c.badge}
                      </span>
                    ) : c.link ? (
                      <span className="text-sm text-smoke transition group-hover:text-bone">↗</span>
                    ) : (
                      <span className="text-[10px] uppercase tracking-wider text-smoke">Credential</span>
                    )}
                  </div>
                  <p className="mt-6 text-sm font-medium leading-snug text-bone">{c.name}</p>
                </>
              );

              if (c.link) {
                return (
                  <motion.a
                    key={`${c.issuer}-${c.name}`}
                    href={c.link}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="link"
                    className="group relative flex w-[245px] shrink-0 snap-start flex-col justify-between rounded-xl bg-ink-2 p-4 ring-1 ring-white/10 transition hover:-translate-y-1 hover:ring-white/30"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: Math.min(i, 6) * 0.04, ease: EASE }}
                  >
                    {inner}
                  </motion.a>
                );
              }

              return (
                <motion.div
                  key={`${c.issuer}-${c.name}`}
                  className="group relative flex w-[245px] shrink-0 snap-start flex-col justify-between rounded-xl bg-ink-2 p-4 ring-1 ring-white/10 transition hover:-translate-y-1 hover:ring-white/25"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: Math.min(i, 6) * 0.04, ease: EASE }}
                >
                  {inner}
                </motion.div>
              );
            })}
          </div>
          <RailButtons rail={rail} />
        </div>
      </div>
    </>
  );
}
