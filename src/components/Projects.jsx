import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  Factory,
  FileCog,
  Github,
  MonitorDot,
  Network,
  Server,
  X,
} from 'lucide-react';
import { companyProjects, ownProjects } from '../data/projects';
import { SectionHeader } from './SectionHeader';
import { Reveal, StaggerGroup, StaggerItem } from './Reveal';

const pad = (n) => String(n).padStart(2, '0');

// Visual-only: pick an icon from the project's name / tag.
function iconFor(p) {
  const n = p.name.toLowerCase();
  if (n.includes('opc server')) return Server;
  if (n.includes('pulse')) return Network;
  if (n.includes('config')) return FileCog;
  if (n.includes('oee')) return BarChart3;
  if (n.includes('job')) return Briefcase;
  if (p.tag === 'Production System') return Factory;
  return MonitorDot;
}

// Cursor-following spotlight (see .spotlight in index.css)
function trackSpotlight(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

/* ---------- Lightbox ---------- */

function Lightbox({ project, index, onClose, onIndex }) {
  const shots = project.screenshots;
  const count = shots.length;
  const go = useCallback((d) => onIndex((index + d + count) % count), [index, count, onIndex]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [go, onClose]);

  const shot = shots[index];
  const navBtn =
    'grid h-11 w-11 place-items-center rounded-full border border-ink-600 bg-ink-900/80 text-bone-100 backdrop-blur transition hover:border-accent-500/60 hover:text-accent-400';

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} screenshots`}
      className="fixed inset-0 z-[100] flex flex-col bg-ink-950/95 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 px-6 py-4 sm:px-10" onClick={(e) => e.stopPropagation()}>
        <div className="min-w-0">
          <p className="eyebrow">
            <span className="text-accent-400">{pad(index + 1)}</span> / {pad(count)}
          </p>
          <p className="mt-1 truncate font-display text-lg text-bone-50">{project.name}</p>
        </div>
        <button
          onClick={onClose}
          aria-label="Close"
          autoFocus
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink-600 text-bone-200 transition hover:border-accent-500/60 hover:text-accent-400"
        >
          <X size={18} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        <AnimatePresence mode="wait">
          <motion.img
            key={shot.src}
            src={shot.src}
            alt={shot.caption}
            onClick={(e) => e.stopPropagation()}
            drag={count > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
            }}
            className="max-h-full max-w-full touch-pan-y cursor-grab active:cursor-grabbing rounded-xl border border-ink-700 object-contain shadow-[0_40px_120px_-30px_rgba(99,102,241,0.35)]"
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
        </AnimatePresence>

        {count > 1 && (
          <>
            <button onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous screenshot" className={`absolute left-6 hidden sm:grid ${navBtn}`}>
              <ChevronLeft size={20} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next screenshot" className={`absolute right-6 hidden sm:grid ${navBtn}`}>
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      <div className="px-6 pb-6 pt-4" onClick={(e) => e.stopPropagation()}>
        <p className="text-center text-sm text-bone-300">{shot.caption}</p>
        {count > 1 && <p className="mt-1 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-bone-400 sm:hidden">Swipe to browse</p>}
        {count > 1 && (
          <div className="mx-auto mt-4 flex max-w-md justify-center gap-2">
            {shots.map((s, i) => (
              <button
                key={s.src}
                onClick={() => onIndex(i)}
                aria-label={`Show screenshot ${i + 1}`}
                className={`w-20 overflow-hidden rounded-md border transition ${
                  i === index ? 'border-accent-500 opacity-100' : 'border-ink-700 opacity-50 hover:opacity-90'
                }`}
              >
                <img src={s.src} alt="" className="aspect-[16/10] w-full object-cover object-top" />
              </button>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

/* ---------- Showcase (own projects, with screenshots) ---------- */

function Gallery({ project, onOpen, flip }) {
  const [active, setActive] = useState(0);
  const shots = project.screenshots;
  const shot = shots[active];

  return (
    <div className="group relative">
      {/* Soft accent halo behind the frame */}
      <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-accent-500/10 opacity-50 blur-3xl transition duration-700 group-hover:opacity-90" />

      <div className="shot-tilt relative" style={{ '--ry': flip ? '5deg' : '-5deg' }}>
        <button
          onClick={() => onOpen(active)}
          className="relative block w-full overflow-hidden rounded-xl border border-ink-600 bg-ink-900 text-left shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] ring-1 ring-white/[0.03] transition duration-500 group-hover:border-accent-500/50"
          aria-label={`Open ${project.name} screenshots`}
        >
          {/* Browser chrome */}
          <div className="flex items-center gap-3 border-b border-ink-700 bg-ink-800/90 px-3.5 py-2.5">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/70" />
            </div>
            <div className="flex min-w-0 flex-1 items-center justify-center">
              <span className="block min-w-0 max-w-full truncate rounded-md border border-ink-600 bg-ink-900/80 px-3 py-0.5 font-mono text-[10px] text-bone-400">
                {shot.caption.split(' — ')[0]}
              </span>
            </div>
            <span className="font-mono text-[10px] text-bone-400">
              {pad(active + 1)}/{pad(shots.length)}
            </span>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden bg-ink-900">
            <AnimatePresence initial={false}>
              <motion.img
                key={shot.src}
                src={shot.src}
                alt={shot.caption}
                width={1440}
                height={900}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
              />
            </AnimatePresence>

            {/* Bottom fade + call to action */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink-950/70 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-ink-600 bg-ink-900/85 px-3 py-1.5 text-xs text-bone-100 backdrop-blur transition group-hover:border-accent-500/60 group-hover:text-accent-400">
              <Expand size={12} /> {shots.length > 1 ? `View ${shots.length} screenshots` : 'View full size'}
            </span>
          </div>
        </button>
      </div>

      {shots.length > 1 && (
        <div className="relative mt-5 flex gap-2.5">
          {shots.map((s, i) => (
            <button
              key={s.src}
              onClick={() => setActive(i)}
              onDoubleClick={() => onOpen(i)}
              aria-label={`Show screenshot: ${s.caption}`}
              aria-pressed={i === active}
              className="group/thumb relative flex-1 text-left"
            >
              <div
                className={`overflow-hidden rounded-lg border transition duration-300 ${
                  i === active
                    ? 'border-accent-500/70 shadow-[0_0_0_3px_rgba(99,102,241,0.15)]'
                    : 'border-ink-700 opacity-50 group-hover/thumb:opacity-90'
                }`}
              >
                <img src={s.src} alt="" loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover object-top" />
              </div>
              <span
                className={`mt-2 block h-px origin-left bg-accent-500 transition-transform duration-500 ${
                  i === active ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ShowcaseRow({ p, i, total, onOpen }) {
  const flip = i % 2 === 1;
  const Icon = iconFor(p);

  return (
    <Reveal>
      <article
        onMouseMove={trackSpotlight}
        className="spotlight relative overflow-hidden rounded-3xl border border-ink-700 bg-gradient-to-b from-ink-800/70 to-ink-900/40 p-6 sm:p-10 lg:p-12"
      >
        {/* Faint grid texture */}
        <div className="pointer-events-none absolute inset-0 bg-grid-faint bg-[size:40px_40px] opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_10%,transparent_65%)]" />
        {/* Oversized index number */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -top-6 select-none font-display text-[9rem] font-bold leading-none tracking-tightest text-white/[0.025] sm:text-[12rem] ${
            flip ? 'left-6' : 'right-6'
          }`}
        >
          {pad(i + 1)}
        </span>

        <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className={`min-w-0 lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
            <Gallery project={p} onOpen={(idx) => onOpen(p, idx)} flip={flip} />
          </div>

          <div className={`min-w-0 lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-accent-500/30 bg-accent-500/10 text-accent-400">
                  <Icon size={18} />
                </span>
                <div className="leading-tight">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone-400">
                    Project {pad(i + 1)} / {pad(total)}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-accent-400">{p.tag}</p>
                </div>
              </div>
              <div className="flex gap-2">
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub repository"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink-600 px-3.5 text-xs text-bone-200 transition hover:border-accent-500/60 hover:text-accent-400"
                  >
                    <Github size={14} /> Code
                  </a>
                )}
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Live demo"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink-600 px-3.5 text-xs text-bone-200 transition hover:border-accent-500/60 hover:text-accent-400"
                  >
                    <ArrowUpRight size={14} /> Live
                  </a>
                )}
              </div>
            </div>

            <h3 className="mt-6 font-display text-2xl leading-[1.15] text-bone-50 sm:text-[2rem]">{p.name}</h3>
            <p className="mt-4 text-sm leading-relaxed text-bone-300 sm:text-base">{p.description}</p>

            {p.highlights && (
              <ul className="mt-6 space-y-3">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm leading-relaxed text-bone-200">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-accent-500/30 bg-accent-500/10 text-accent-400">
                      <Check size={11} strokeWidth={3} />
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 border-t border-ink-700 pt-6">
              <p className="eyebrow mb-3 text-[10px]">Stack</p>
              <div className="flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span key={s} className="tag">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/* ---------- Bento cards (company projects) ---------- */

function CompanyCard({ p, i, large }) {
  const Icon = iconFor(p);
  return (
    <div
      onMouseMove={trackSpotlight}
      className="spotlight group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink-700 bg-ink-800/50 p-7 transition duration-300 hover:-translate-y-1 hover:border-accent-500/40 hover:shadow-glow"
    >
      {/* Top accent hairline on hover */}
      <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent-500 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

      <div className="relative flex items-start justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-xl border border-ink-600 bg-ink-900/80 text-bone-200 transition duration-300 group-hover:border-accent-500/40 group-hover:text-accent-400">
          <Icon size={19} />
        </span>
        <span className="font-mono text-[11px] tracking-[0.2em] text-bone-400">{pad(i + 1)}</span>
      </div>

      <p className="relative mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-accent-400">{p.tag}</p>
      <h3 className={`relative mt-2 font-display leading-snug text-bone-50 ${large ? 'text-2xl' : 'text-xl'}`}>{p.name}</h3>
      <p className="relative mt-3 flex-1 text-sm leading-relaxed text-bone-300">{p.description}</p>

      <div className="relative mt-6 flex flex-wrap gap-1.5 border-t border-ink-700/80 pt-5">
        {p.stack.map((s) => (
          <span key={s} className="tag">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function GroupHeading({ letter, label, note, count }) {
  return (
    <Reveal>
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-accent-500/40 font-mono text-xs text-accent-400">
            {letter}
          </span>
          <div>
            <p className="font-display text-xl text-bone-50 sm:text-2xl">{label}</p>
            {note && <p className="mt-0.5 text-xs text-bone-400">{note}</p>}
          </div>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone-400">
          {pad(count)} projects
        </span>
      </div>
      <div className="mb-10 h-px w-full bg-gradient-to-r from-accent-500/50 via-ink-700 to-transparent" />
    </Reveal>
  );
}

/* ---------- Section ---------- */

export default function Projects() {
  const [lightbox, setLightbox] = useState(null); // { project, index }
  const open = useCallback((project, index) => setLightbox({ project, index }), []);
  const close = useCallback(() => setLightbox(null), []);
  const setIndex = useCallback((index) => setLightbox((l) => (l ? { ...l, index } : l)), []);

  return (
    <section id="projects" className="section">
      <div className="container-page">
        <SectionHeader
          kicker="03 / Selected Work"
          title={
            <>
              Projects, <span className="text-accent-500">shipped.</span>
            </>
          }
          lead="Industrial software I've built myself, with screenshots, and the production systems I built for pharma and manufacturing floors at Kevision Systems."
        />

        <div className="mt-16">
          <GroupHeading letter="A" label="Own builds" note="Click any screenshot to view full size" count={ownProjects.length} />
          <div className="space-y-10 lg:space-y-14">
            {ownProjects.map((p, i) => (
              <ShowcaseRow key={p.name} p={p} i={i} total={ownProjects.length} onOpen={open} />
            ))}
          </div>
        </div>

        <div className="mt-28">
          <GroupHeading
            letter="B"
            label="Production systems · Kevision Systems"
            note="Client software — screenshots not public"
            count={companyProjects.length}
          />
          {/* Bento: first two cards wide, the rest in thirds */}
          <StaggerGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
            {companyProjects.map((p, i) => {
              const large = i < 2;
              const isLastOdd = i === companyProjects.length - 1 && companyProjects.length % 2 === 1;
              return (
                <StaggerItem
                  key={p.name}
                  className={`${large ? 'lg:col-span-3' : 'lg:col-span-2'} ${isLastOdd ? 'md:col-span-2 lg:col-span-2' : ''}`}
                >
                  <CompanyCard p={p} i={i} large={large} />
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <Lightbox project={lightbox.project} index={lightbox.index} onClose={close} onIndex={setIndex} />
        )}
      </AnimatePresence>
    </section>
  );
}
