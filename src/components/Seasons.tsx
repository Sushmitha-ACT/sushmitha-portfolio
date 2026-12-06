import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { experience, seasons } from '../data/portfolio';
import { EASE, SectionHeading } from './fx';
import EpisodeCard from './EpisodeCard';
import { RailButtons } from './Rail';

export default function Seasons() {
  const [active, setActive] = useState(2);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    approtech: true,
    proeduvate: true,
    'tamilan-skills': false,
    codomax: false,
    interncircle: false,
  });
  const season = seasons[active];
  const rail = useRef<HTMLDivElement>(null);

  const toggle = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <SectionHeading
        kicker={`${seasons.length} Seasons`}
        title="My Journey"
        aside={<p className="max-w-xs text-sm text-mist">Explore the series by season or expand any internship below for full project responsibilities.</p>}
      />

      {/* season selector */}
      <div className="rail gutter mb-8 flex gap-2 overflow-x-auto" role="tablist" aria-label="Seasons">
        {seasons.map((s, i) => (
          <button
            key={s.number}
            role="tab"
            aria-selected={i === active}
            type="button"
            onClick={() => {
              setActive(i);
              rail.current?.scrollTo({ left: 0, behavior: 'smooth' });
            }}
            className={`relative shrink-0 rounded-full px-4 py-2.5 text-left transition ${i === active ? 'text-ink' : 'text-mist hover:text-bone'}`}
          >
            {i === active && <motion.span layoutId="season-pill" className="absolute inset-0 rounded-full bg-bone" transition={{ duration: 0.5, ease: EASE }} />}
            <span className="relative block text-[10px] font-bold tracking-[0.24em]">SEASON {String(s.number).padStart(2, '0')}</span>
            <span className="relative block whitespace-nowrap text-sm font-semibold">{s.title}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={season.number}
          initial={{ opacity: 0, x: 40, filter: 'blur(8px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, x: -40, filter: 'blur(8px)' }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <div className="gutter mb-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h3 className="font-display text-4xl tracking-wide text-bone sm:text-5xl">
              <span className="text-outline mr-3">S{String(season.number).padStart(2, '0')}</span>
              {season.title}
            </h3>
            <span className="text-sm text-mist">
              {season.period} · {season.episodes.length} {season.episodes.length === 1 ? 'Episode' : 'Episodes'}
            </span>
          </div>
          <p className="gutter max-w-3xl text-[15px] leading-relaxed text-bone/75">{season.synopsis}</p>

          <div className="group/rail relative">
            <div ref={rail} className="rail gutter flex snap-x snap-mandatory gap-4 overflow-x-auto py-8 [perspective:1200px]">
              {season.episodes.map((e, i) => (
                <EpisodeCard key={e.code} episode={e} index={i} />
              ))}
            </div>
            <RailButtons rail={rail} />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Expandable Internship Timeline */}
      <div className="gutter mt-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-crimson-2">Experience Timeline</p>
            <h3 className="mt-1 font-sans text-xl font-semibold text-bone sm:text-2xl">
              Internships <span className="text-mist">· {experience.length} roles</span>
            </h3>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setExpanded(Object.fromEntries(experience.map((e) => [e.id, true])))}
              className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-medium text-mist transition hover:border-white/40 hover:text-bone"
            >
              Expand all
            </button>
            <button
              type="button"
              onClick={() => setExpanded(Object.fromEntries(experience.map((e) => [e.id, false])))}
              className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-medium text-mist transition hover:border-white/40 hover:text-bone"
            >
              Collapse all
            </button>
          </div>
        </div>

        <div className="relative space-y-4 before:absolute before:bottom-6 before:left-4 before:top-6 before:hidden before:w-px before:bg-white/10 sm:pl-10 sm:before:block">
          {experience.map((exp, idx) => {
            const isOpen = !!expanded[exp.id];
            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-5% 0px' }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: EASE }}
                className="relative rounded-2xl bg-ink-2 ring-1 ring-white/10 transition hover:ring-white/20"
              >
                <span
                  aria-hidden
                  className={`absolute -left-[30px] top-7 hidden h-3 w-3 rounded-full ring-4 ring-ink sm:block ${
                    exp.status === 'Ongoing' ? 'bg-amber-400' : 'bg-crimson'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => toggle(exp.id)}
                  aria-expanded={isOpen}
                  className="flex w-full flex-wrap items-center justify-between gap-3 p-5 text-left sm:p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-smoke">0{idx + 1}</span>
                      <h4 className="font-display text-2xl leading-none tracking-wide text-bone sm:text-3xl">{exp.company}</h4>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          exp.status === 'Ongoing'
                            ? 'bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/30'
                            : 'bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/30'
                        }`}
                      >
                        {exp.status}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-crimson-2">{exp.role}</p>
                    <p className="mt-1 text-xs text-mist">{exp.summary}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-medium text-mist">{exp.period}</span>
                    <span
                      aria-hidden
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-xs text-bone transition"
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-4 border-t border-white/10 p-5 sm:p-6 md:grid-cols-2">
                        {exp.projects.map((proj) => (
                          <div key={proj.title} className="rounded-xl bg-ink/80 p-4 ring-1 ring-white/[0.07]">
                            <h5 className="text-sm font-semibold text-bone">{proj.title}</h5>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {proj.stack.map((tech) => (
                                <span key={tech} className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[11px] text-mist">
                                  {tech}
                                </span>
                              ))}
                            </div>
                            <ul className="mt-3 space-y-1.5">
                              {proj.points.map((pt) => (
                                <li key={pt} className="flex gap-2 text-xs leading-relaxed text-bone/80">
                                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-crimson-2" />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </>
  );
}
