import { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { certifications, education, experience, profile, projects, type ProfileId } from '../data/portfolio';
import { useFinePointer } from '../hooks/useMedia';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { EASE, Magnetic, Particles } from './fx';
import { SeriesMark } from './Poster';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } } };
const item = {
  hidden: { opacity: 0, y: 28, filter: 'blur(10px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE } },
};

export default function Hero({ onPlay, onResume, profileId }: { onPlay: () => void; onResume: () => void; profileId: ProfileId }) {
  const ref = useRef<HTMLElement>(null);
  const fine = useFinePointer();
  const { scrollTo } = useSmoothScroll();

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-28%']);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const blackout = useTransform(scrollYProgress, [0.35, 1], [0, 1]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 18 });
  const py = useSpring(my, { stiffness: 60, damping: 18 });
  const imgRotY = useTransform(px, [-1, 1], [-4, 4]);
  const imgRotX = useTransform(py, [-1, 1], [3, -3]);
  const imgShiftX = useTransform(px, [-1, 1], [-10, 10]);
  const chipX = useTransform(px, [-1, 1], [16, -16]);
  const chipY = useTransform(py, [-1, 1], [12, -12]);
  const glowX = useTransform(px, [-1, 1], ['-6%', '6%']);

  const meta = [
    education[0].period,
    education[0].score,
    `${experience.length} Internships`,
    `${projects.length} Projects`,
    `${certifications.length} Certifications`,
  ];

  const floating = [
    { text: 'CGPA 9.0', sub: 'B.E. CSE · Sem 4', pos: 'left-[2%] top-[28%]', depth: 1 },
    { text: '97% Topper', sub: 'NPTEL Java', pos: 'right-[0%] top-[18%]', depth: -1 },
    { text: 'FastAPI · Node.js · Java', sub: 'REST · JWT · RBAC', pos: 'right-[4%] bottom-[22%]', depth: 0.6 },
  ];

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden"
      onPointerMove={(e) => {
        if (!fine) return;
        mx.set((e.clientX / window.innerWidth) * 2 - 1);
        my.set((e.clientY / window.innerHeight) * 2 - 1);
      }}
    >
      {/* atmosphere */}
      <motion.div aria-hidden className="absolute inset-0" style={{ x: glowX }}>
        <div className="absolute right-[-10%] top-[-10%] h-[90vh] w-[80vw] rounded-full bg-[radial-gradient(closest-side,rgba(225,29,72,0.34),rgba(225,29,72,0.08)_55%,transparent)] blur-2xl lg:right-[-4%] lg:w-[60vw]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[70vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(90,20,120,0.22),transparent)] blur-2xl" />
      </motion.div>
      <Particles className="z-[1]" color="251,113,133" />
      <div aria-hidden className="absolute inset-0 z-[1] overflow-hidden">
        <span className="light-streak left-[40%] top-[22%] w-[50vw]" style={{ animationDelay: '1.2s' }} />
        <span className="light-streak left-[30%] top-[64%] w-[40vw]" style={{ animationDelay: '3.6s' }} />
        <span className="light-streak left-[55%] top-[44%] w-[30vw]" style={{ animationDelay: '5.2s' }} />
      </div>

      {/* portrait */}
      <motion.div
        className="absolute inset-x-0 top-12 z-[2] flex h-[62svh] items-end justify-center sm:h-[68svh] lg:bottom-0 lg:left-auto lg:right-[3vw] lg:top-20 lg:h-auto lg:w-[52vw] xl:right-[6vw] xl:w-[46vw]"
        style={{ y: imgY, scale: imgScale, opacity: fade }}
      >
        <motion.div
          className="relative h-full w-full lg:h-[86vh]"
          style={{ rotateY: imgRotY, rotateX: imgRotX, x: imgShiftX, transformPerspective: 1200 }}
          initial={{ clipPath: 'inset(100% -30% -10% -30%)', opacity: 0 }}
          animate={{ clipPath: 'inset(-30% -30% -10% -30%)', opacity: 1 }}
          transition={{ duration: 1.6, ease: EASE, delay: 0.1 }}
        >
          <div aria-hidden className="absolute bottom-[8%] left-1/2 h-[78%] w-[78%] -translate-x-1/2 rounded-full border border-crimson-2/20 shadow-[0_0_120px_rgba(225,29,72,0.3),inset_0_0_80px_rgba(225,29,72,0.16)]" />
          <img
            src={profile.portrait.src}
            srcSet={profile.portrait.srcSet}
            sizes="(max-width: 1024px) 100vw, 52vw"
            alt={profile.portrait.alt}
            className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 object-contain object-bottom drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)] [mask-image:linear-gradient(to_bottom,black_65%,transparent_98%)]"
          />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_30%,rgba(251,113,133,0.14),transparent_70%)] mix-blend-screen" />

          {floating.map((f, i) => (
            <FloatChip key={f.text} {...f} index={i} mx={chipX} my={chipY} />
          ))}
        </motion.div>
      </motion.div>

      {/* readability gradients */}
      <div aria-hidden className="absolute inset-x-0 top-[40svh] z-[3] h-[36svh] bg-gradient-to-b from-transparent via-ink/75 to-ink lg:hidden" />
      <div aria-hidden className="absolute inset-0 z-[3] hidden bg-[linear-gradient(90deg,var(--color-ink)_0%,rgba(7,8,13,0.78)_36%,transparent_62%)] lg:block" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 z-[3] h-48 bg-gradient-to-t from-ink to-transparent" />

      {/* copy */}
      <motion.div
        className="gutter relative z-[4] flex min-h-[100svh] flex-col justify-end pb-16 pt-[50svh] sm:pb-20 lg:max-w-[56vw] lg:justify-center lg:pb-0 lg:pt-24"
        style={{ y: textY, opacity: fade }}
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={item} className="mb-3 flex items-center gap-3 text-lg">
          <SeriesMark />
          <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-smoke">· {profile.location}</span>
        </motion.div>

        <motion.h1 variants={item} className="font-display leading-[0.84] tracking-[0.02em] text-bone" style={{ fontSize: 'clamp(3.8rem, 11vw, 9.6rem)' }}>
          <span className="shimmer-text">{profile.displayName}</span>
        </motion.h1>

        <motion.p variants={item} className="mt-2 font-sans text-xs font-bold uppercase tracking-[0.22em] text-crimson-2 sm:text-sm sm:tracking-[0.28em]">
          {profile.role}
        </motion.p>

        <motion.div variants={item} className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-medium text-mist">
          <span className="rounded border border-white/25 px-1.5 py-px text-[10px] font-bold tracking-wider text-bone">B.E. CSE</span>
          {meta.map((m, i) => (
            <span key={m} className="flex items-center gap-3">
              {i > 0 && <span className="h-1 w-1 rounded-full bg-smoke" />}
              {m}
            </span>
          ))}
        </motion.div>

        <motion.p variants={item} className="mt-4 max-w-xl text-[15px] leading-relaxed text-bone/85 sm:text-base">
          {profile.intro}
        </motion.p>

        {/* Primary CTA Buttons */}
        <motion.div variants={item} className="mt-7 flex flex-wrap items-center gap-3">
          <Magnetic>
            <button
              type="button"
              data-cursor="play"
              onClick={() => scrollTo('#originals')}
              className="flex min-h-12 items-center gap-2.5 rounded-md bg-bone px-6 py-3 text-sm font-bold text-ink transition hover:bg-white sm:px-7 sm:text-[15px]"
            >
              <span>▶</span> View Projects
            </button>
          </Magnetic>
          <Magnetic>
            <a
              href={profile.resumePdf}
              download={profile.resumeFileName}
              data-cursor="link"
              className="glass flex min-h-12 items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold text-bone transition hover:bg-white/15 sm:px-6 sm:text-[15px]"
            >
              <span>⤓</span> Download Resume
            </a>
          </Magnetic>
          <Magnetic>
            <button
              type="button"
              onClick={() => scrollTo('#contact')}
              className="flex min-h-12 items-center gap-2 rounded-md border border-crimson-2/40 bg-crimson/15 px-5 py-3 text-sm font-semibold text-bone transition hover:bg-crimson/30 sm:px-6 sm:text-[15px]"
            >
              Contact Me
            </button>
          </Magnetic>
          {profileId === 'recruiter' && (
            <button
              type="button"
              onClick={onResume}
              className="flex min-h-12 items-center rounded-md border border-white/20 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-mist transition hover:border-bone hover:text-bone"
            >
              View PDF
            </button>
          )}
          <button
            type="button"
            onClick={onPlay}
            aria-label="Play highlight reel"
            title="Play Intro Reel"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-sm text-bone transition hover:border-bone hover:bg-white/10"
          >
            ▶
          </button>
        </motion.div>

        {/* Social Links */}
        <motion.div variants={item} className="mt-5 flex flex-wrap items-center gap-5 text-xs font-semibold uppercase tracking-[0.2em] text-mist">
          <a href={profile.links.github} target="_blank" rel="noreferrer" data-cursor="link" className="inline-flex items-center gap-1.5 transition hover:text-bone">
            GitHub ↗
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" data-cursor="link" className="inline-flex items-center gap-1.5 transition hover:text-bone">
            LinkedIn ↗
          </a>
          <a href={`mailto:${profile.email}`} data-cursor="link" className="inline-flex items-center gap-1.5 transition hover:text-bone">
            {profile.email}
          </a>
        </motion.div>
      </motion.div>

      <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-[5] bg-ink" style={{ opacity: blackout }} />
    </section>
  );
}

type MV = ReturnType<typeof useTransform<number, number>>;

function FloatChip({ text, sub, pos, depth, index, mx, my }: { text: string; sub: string; pos: string; depth: number; index: number; mx: MV; my: MV }) {
  const x = useTransform(mx, (n: number) => n * depth);
  const y = useTransform(my, (n: number) => n * depth);
  return (
    <motion.div
      className={`glass absolute hidden rounded-xl px-4 py-2.5 md:block ${pos}`}
      style={{ x, y }}
      initial={{ opacity: 0, filter: 'blur(6px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.9, delay: 1.2 + index * 0.18, ease: EASE }}
    >
      <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut' }}>
        <p className="text-sm font-semibold text-bone">{text}</p>
        <p className="text-[10px] uppercase tracking-[0.2em] text-mist">{sub}</p>
      </motion.div>
    </motion.div>
  );
}
