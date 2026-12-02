import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Link, useNavigate } from "@tanstack/react-router";
import { AppWindow, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, BrainCircuit, Briefcase, Building2, Check, CircleHelp, Cloud, Cpu, Facebook, Github, Globe, GraduationCap, HeartHandshake, HeartPulse, Instagram, Landmark, Layers, Linkedin, Mail, MessageCircle, Rocket, ShieldCheck, ShoppingBag, Smartphone, Store, Truck, User, UtensilsCrossed, X } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { projects } from "@/data/projects";
import ZeeHero from "./ZeeHero";
import { services as serviceData } from "@/data/services";
import { industries as industryData } from "@/data/industries";
import { trackGAEvent } from "../../lib/analytics";
import imgAsjad from "@/assets/images/asjad.webp";
import imgAsad from "@/assets/images/asad.webp";
import imgAhsan from "@/assets/images/ahsan.webp";
import imgHassan from "@/assets/images/hassan.webp";


export const EMAIL = "zeploytech@gmail.com";
export const WHATSAPP = "https://wa.me/923033236878";
const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- shared building blocks ---------- */
export const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: EASE },
};

export const btnPrimary =
  "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-primary px-8 text-[15px] font-medium text-on-primary transition-[transform,background-color] duration-300 hover:bg-primary-hover hover:-translate-y-0.5";
export const btnSecondary =
  "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-border-strong px-8 text-[15px] font-medium text-text-heading transition-[transform,background-color] duration-300 hover:bg-surface hover:-translate-y-0.5";

export function Wrap({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1920px] px-5 md:px-10 lg:px-16 xl:px-20 ${className}`}>{children}</div>;
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-text-subtle">{children}</p>
  );
}

/** Heading whose words rise into view one after another. Words wrapped in *asterisks* are set in the muted accent colour. */
export function RevealTitle({ text, className = "", as = "h2" }: { text: string; className?: string; as?: "h1" | "h2" }) {
  const Tag = motion[as];
  const words = text.split(" ");
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ staggerChildren: 0.06 }}
    >
      {words.map((w, i) => {
        const italic = w.includes("*");
        const clean = w.replace(/\*/g, "");
        return (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
            <motion.span
              className={`inline-block ${italic ? "text-text-muted" : ""}`}
              variants={{ hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 0.9, ease: EASE } } }}
            >
              {clean}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

export const titleCls = "font-display font-medium tracking-[-0.03em] text-[clamp(36px,5.4vw,76px)] leading-[1] text-text-heading";

/** Card that follows the pointer in 3D. */
function HoverTilt({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [9, -9]), { stiffness: 180, damping: 18 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-9, 9]), { stiffness: 180, damping: 18 });
  return (
    <motion.div
      className={className}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

function Section({ id, children, className = "" }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`border-t border-border py-24 md:py-36 scroll-mt-[76px] ${className}`}>
      <Wrap>{children}</Wrap>
    </section>
  );
}

function scrollToContact(e: React.MouseEvent<HTMLAnchorElement>, label: string) {
  e.preventDefault();
  trackGAEvent("contact_click", { button_text: label });
  const el = document.getElementById("contact");
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: "smooth" });
}

/** Counts a figure such as "50+" up from 0 the first time it scrolls into view. */
export function CountUp({ value, delay = 0 }: { value: string; delay?: number }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !match) return;
    if (reduce) {
      el.textContent = String(target);
      return;
    }
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.8,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, reduce, target, delay]);

  if (!match) return <>{value}</>;
  return (
    <span aria-label={value}>
      <span ref={ref} aria-hidden="true">0</span>
      <span aria-hidden="true">{suffix}</span>
    </span>
  );
}

/* ---------- HERO ---------- */
const heroLines = [
  { text: "We build software", italic: false },
  { text: "that scales your", italic: false },
  { text: "business.", italic: true },
];

const marqueeItems = ["Web applications", "Mobile apps", "SaaS platforms", "AI systems", "Cloud infrastructure", "Startup MVPs"];

export function Hero() {
  return (
    <section id="top" className="first-screen relative overflow-hidden pt-[76px] desk:pt-[calc(var(--nav-h,76px)/var(--hz))]">
      <Wrap className="grid items-center gap-6 pt-14 pb-16 md:pt-20 lg:grid-cols-[1.3fr_1fr] lg:gap-10 lg:pt-24 lg:pb-24 desk:min-h-[calc((100svh-var(--nav-h,76px))/var(--hz))] desk:grid-cols-[1.3fr_1fr] desk:gap-10 desk:px-20 desk:py-12">
        <div className="relative z-10">
          <div className="fade-in" style={{ animationDelay: "0.1s" }}>
            <Eyebrow>Software engineering studio</Eyebrow>
          </div>
          <h1 className="mt-8 font-display font-medium tracking-[-0.03em] text-[clamp(40px,7.2vw,120px)] leading-[1.02] text-text-heading desk:text-[116px]">
            {heroLines.map((l, i) => (
              <span key={l.text} className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
                <span className={`rise ${l.italic ? "text-text-muted" : ""}`} style={{ animationDelay: `${0.15 + i * 0.12}s` }}>
                  {l.text}
                </span>
              </span>
            ))}
          </h1>
          <p className="fade-in mt-8 max-w-[480px] text-lg leading-relaxed text-text-muted md:text-xl desk:text-xl" style={{ animationDelay: "0.6s" }}>
            Web platforms, mobile apps and AI systems, engineered to last.
          </p>
          <div className="fade-in mt-10 flex flex-wrap gap-4" style={{ animationDelay: "0.75s" }}>
            <a href="#contact" onClick={(e) => scrollToContact(e, "Start a project hero")} className={btnPrimary}>
              Start a project
            </a>
            <a href="#work" onClick={() => trackGAEvent("portfolio_click", { button_text: "See our work" })} className={btnSecondary}>
              See our work
            </a>
          </div>
        </div>

        <div className="fade-in relative w-full pt-10 lg:pt-0 lg:pr-16 xl:pr-24 desk:pt-0 desk:pr-24" style={{ animationDelay: "0.4s" }}>
          <ZeeHero />
        </div>
      </Wrap>

      <Wrap>
        <dl className="fade-in grid grid-cols-3 gap-6 border-t border-border py-10" style={{ animationDelay: "0.9s" }}>
          {[
            ["50+", "Projects shipped"],
            ["30+", "Clients"],
            ["6", "Countries served"],
          ].map(([n, lbl]) => (
            <div key={lbl} className="flex flex-col-reverse">
              <dt className="mt-2 text-[13px] text-text-subtle md:text-sm">{lbl}</dt>
              <dd className="font-display font-medium tracking-[-0.03em] text-[clamp(34px,4.6vw,64px)] leading-none text-text-heading tabular-nums">
                <CountUp value={n} delay={0.9} />
              </dd>
            </div>
          ))}
        </dl>
      </Wrap>

      <div aria-hidden="true" className="overflow-hidden border-y border-border py-6 md:py-8">
        <div className="marquee flex w-max gap-12 whitespace-nowrap font-display font-medium tracking-[-0.03em] text-[clamp(26px,3.2vw,44px)] text-text-muted">
          {[...marqueeItems, ...marqueeItems].map((m, i) => (
            <span key={i} className="flex items-center gap-12">
              {m}
              <span className="h-1.5 w-1.5 rounded-full bg-border-strong" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- WORK ---------- */
const work = [
  { name: "MockAI", kind: "AI interview evaluation platform", industry: "AI · Education", image: "/projects/mockai.webp" },
  { name: "EduCart", kind: "Full stack e-commerce platform", industry: "E-commerce", image: "/projects/educart.webp" },
  { name: "PulseFit ERP", kind: "Gym management platform", industry: "Fitness", image: "/projects/gym-management-system.webp" },
  { name: "FrameGrill Hub", kind: "Restaurant management and online ordering", industry: "Hospitality", image: "/projects/framegrill.webp" },
  { name: "Oh My Fries", kind: "Food delivery and loyalty app", industry: "Hospitality", image: "/projects/oh-my-fries.webp" },
  { name: "EdilVista", kind: "Construction management suite", industry: "Construction", image: "/projects/italian-construction.webp" },
  { name: "NeuralPay", kind: "Programmable billing engine", industry: "FinTech", image: "/projects/neuralpay.webp" },
  { name: "Cortex Mesh", kind: "Distributed LLM inference platform", industry: "AI infrastructure", image: "/projects/cortex.webp" },
  { name: "Synthwave", kind: "Real-time analytics engine", industry: "Data", image: "/projects/synthwave.webp" },
  { name: "TuneBox Studio", kind: "Audio streaming and collaboration suite", industry: "Media", image: "/projects/tunebox.webp" },
  { name: "ApexInventory Hub", kind: "Multi-warehouse inventory management", industry: "Retail · Logistics", image: "/projects/inventory-system.webp" },
];

const pad = (n: number) => String(n).padStart(2, "0");
type WorkItem = (typeof work)[number];

const metaLabel = "text-[12px] font-medium uppercase tracking-[0.2em] text-text-subtle";

/** Splits "Reduced processing time by 50%" into a headline figure and the sentence. */
function splitOutcome(o: string) {
  const m = o.match(/\d+(?:\.\d+)?\s?(?:%|x|×)/i);
  return m ? { figure: m[0].replace(/\s/g, ""), text: o } : { figure: null, text: o };
}

function ProjectDialog({
  item,
  next,
  position,
  total,
  onClose,
  onPrev,
  onNext,
  onContact,
}: {
  item: WorkItem | null;
  next: WorkItem | null;
  position: number;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onContact: () => void;
}) {
  const d = item ? projects.find((x) => x.name === item.name) : undefined;
  const bodyRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Start each project at the top.
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
    infoRef.current?.scrollTo({ top: 0 });
  }, [item?.name]);

  const iconBtn =
    "flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-text-heading transition-colors hover:bg-surface focus-visible:bg-surface";
  const fade = reduce ? {} : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4, ease: EASE } };
  const thinScroll = "[scrollbar-color:var(--color-border-strong)_transparent] [scrollbar-width:thin]";

  return (
    <Dialog open={!!item} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") onNext();
          if (e.key === "ArrowLeft") onPrev();
        }}
        className="flex h-[calc(100dvh-24px)] w-[calc(100vw-24px)] max-w-[1440px] flex-col gap-0 overflow-hidden rounded-2xl border-border-strong/60 bg-bg p-0 text-text sm:rounded-2xl md:h-[calc(100dvh-48px)] [&>button:last-child]:hidden"
      >
        {item && (
          <>
            {/* Top bar */}
            <div className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border px-5 md:px-8">
              <p className="flex min-w-0 items-center gap-3 text-[13px] text-text-subtle">
                <span className="whitespace-nowrap font-mono tabular-nums text-text-heading">
                  {pad(position)} <span className="text-text-subtle">/ {pad(total)}</span>
                </span>
                <span aria-hidden="true" className="hidden h-3 w-px bg-border-strong sm:block" />
                <span className="hidden truncate sm:inline">Selected work</span>
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <button type="button" onClick={onPrev} aria-label="Previous project" className={iconBtn}>
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button type="button" onClick={onNext} aria-label="Next project" className={iconBtn}>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <span aria-hidden="true" className="mx-1 h-6 w-px bg-border" />
                <DialogClose aria-label="Close" className={iconBtn}>
                  <X className="h-4 w-4" />
                </DialogClose>
              </div>
            </div>

            {/* Body: details on the left, screenshot on the right (stacked on phones) */}
            <div
              ref={bodyRef}
              className={`min-h-0 flex-1 overflow-y-auto overscroll-contain lg:grid lg:grid-cols-[minmax(380px,0.8fr)_minmax(0,1.3fr)] lg:overflow-hidden ${thinScroll}`}
            >
              {/* Screenshot */}
              <div className="relative border-b border-border bg-surface/50 p-4 sm:p-6 lg:order-2 lg:flex lg:min-h-0 lg:items-center lg:justify-center lg:border-b-0 lg:border-l lg:p-10 xl:p-14">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(47,102,240,0.14),transparent_65%)]"
                />
                <motion.img
                  key={item.image}
                  {...(reduce ? {} : { initial: { opacity: 0, scale: 0.98 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.5, ease: EASE } })}
                  src={item.image}
                  alt={`${item.name}, ${item.kind}`}
                  width="1024"
                  height="683"
                  decoding="async"
                  className="relative block h-auto w-full rounded-lg border border-border-strong/60 shadow-[0_40px_80px_-24px_rgba(0,0,0,0.75)] lg:max-h-full lg:w-auto lg:max-w-full lg:object-contain"
                />
              </div>

              {/* Details */}
              <div ref={infoRef} className={`flex flex-col lg:order-1 lg:min-h-0 lg:overflow-y-auto ${thinScroll}`}>
                <motion.div key={item.name} {...fade} className="flex-1 px-5 py-8 sm:px-8 md:py-10 xl:px-12">
                  <span className="inline-flex items-center rounded-full border border-border-strong px-3 py-1 text-[12px] text-text-muted">{item.industry}</span>
                  <DialogTitle className="mt-5 font-display text-[40px] font-medium leading-[0.98] tracking-[-0.04em] text-text-heading md:text-[52px]">
                    {item.name}
                  </DialogTitle>
                  <p className="mt-3 text-[17px] text-text-muted">{item.kind}</p>
                  {d && <DialogDescription className="mt-6 text-[15px] leading-relaxed text-text md:text-[16px]">{d.desc}</DialogDescription>}

                  {d?.outcomes && d.outcomes.length > 0 && (
                    <div className="mt-8 grid grid-cols-2 gap-3">
                      {d.outcomes.map((o) => {
                        const { figure, text } = splitOutcome(o);
                        return (
                          <div key={o} className={`border-t border-border-strong pt-4 ${figure ? "" : "col-span-2"}`}>
                            {figure && <p className="font-display text-[36px] font-medium leading-none tracking-[-0.04em] text-text-heading">{figure}</p>}
                            <p className={figure ? "mt-2 text-[13px] leading-snug text-text-muted" : "text-[15px] leading-snug text-text-heading"}>{text}</p>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {d?.features && d.features.length > 0 && (
                    <div className="mt-9">
                      <p className={metaLabel}>Key features</p>
                      <ul className="mt-4 space-y-2.5">
                        {d.features.map((f) => (
                          <li key={f} className="flex gap-3 text-[15px] leading-snug text-text">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-text-heading" strokeWidth={2} />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {d?.tech && d.tech.length > 0 && (
                    <div className="mt-9">
                      <p className={metaLabel}>Built with</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {d.tech.map((t) => (
                          <span key={t} className="rounded-full border border-border-strong px-3 py-1.5 text-[13px] text-text">{t}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={onContact}
                    className="mt-10 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-primary px-6 text-[14px] font-medium text-on-primary transition-colors hover:bg-primary-hover"
                  >
                    Start a similar project <ArrowRight className="h-4 w-4" />
                  </button>
                </motion.div>

                {/* Next project */}
                {next && next.name !== item.name && (
                  <button
                    type="button"
                    onClick={onNext}
                    className="group flex w-full items-center gap-4 border-t border-border px-5 py-5 text-left transition-colors hover:bg-surface sm:px-8 xl:px-12"
                  >
                    <span className="w-[88px] shrink-0 overflow-hidden rounded-md border border-border">
                      <img src={`/projects/mobile/${next.image.split("/").pop()}`} alt="" loading="lazy" width="600" height="400" className="aspect-[3/2] w-full object-cover object-top" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] uppercase tracking-[0.2em] text-text-subtle">Next project</span>
                      <span className="mt-1 block truncate font-display text-[20px] font-medium tracking-[-0.02em] text-text-heading">{next.name}</span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-text-heading transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

/** Broad groups used by the filter. Each project belongs to exactly one. */
const FILTERS = ["All", "AI & data", "Commerce & finance", "Operations", "Consumer apps"] as const;
type Filter = (typeof FILTERS)[number];
const GROUP: Record<string, Exclude<Filter, "All">> = {
  MockAI: "AI & data",
  "Cortex Mesh": "AI & data",
  Synthwave: "AI & data",
  EduCart: "Commerce & finance",
  NeuralPay: "Commerce & finance",
  "ApexInventory Hub": "Commerce & finance",
  "PulseFit ERP": "Operations",
  EdilVista: "Operations",
  "FrameGrill Hub": "Consumer apps",
  "Oh My Fries": "Consumer apps",
  "TuneBox Studio": "Consumer apps",
};

/** Where a card sits in the 3D showcase, given its distance from the centre. */
function coverflow(offset: number, narrow: boolean) {
  const abs = Math.abs(offset);
  const spread = narrow ? 62 : 46; // % of the stage width between neighbours
  return {
    x: `${offset * spread}%`,
    rotateY: Math.max(-48, Math.min(48, -offset * 38)),
    scale: abs === 0 ? 1 : Math.max(0.62, 0.84 - (abs - 1) * 0.1),
    z: -abs * 140,
    opacity: abs > 2 ? 0 : abs === 2 ? 0.35 : abs === 1 ? 0.7 : 1,
    zIndex: 20 - abs,
  };
}

export function Work() {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("All");
  const [index, setIndex] = useState(0);
  const [openName, setOpenName] = useState<string | null>(null);
  const [narrow, setNarrow] = useState(false);
  const dragged = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const list = filter === "All" ? work : work.filter((p) => GROUP[p.name] === filter);
  const current = list[Math.min(index, list.length - 1)];
  const details = projects.find((x) => x.name === current.name);
  const openIdx = openName === null ? -1 : list.findIndex((p) => p.name === openName);

  const go = (i: number) => setIndex((i + list.length) % list.length);
  const move = (delta: number) => setIndex((cur) => (cur + delta + list.length) % list.length);

  const pickFilter = (f: Filter) => {
    setFilter(f);
    setIndex(0);
    trackGAEvent("portfolio_click", { button_text: `Filter ${f}` });
  };

  const open = (p: WorkItem) => {
    setOpenName(p.name);
    trackGAEvent("portfolio_click", { button_text: `Open ${p.name}` });
  };

  const step = (dir: 1 | -1) => {
    if (openIdx < 0) return;
    const nextIdx = (openIdx + dir + list.length) % list.length;
    setOpenName(list[nextIdx].name);
    setIndex(nextIdx);
  };

  const count = (f: Filter) => (f === "All" ? work.length : work.filter((p) => GROUP[p.name] === f).length);
  const firstSentence = details?.desc.split(". ")[0].replace(/\.$/, "");
  const result = details?.outcomes?.[0];
  const arrowBtn =
    "flex h-12 w-12 items-center justify-center rounded-full border border-border-strong text-text-heading transition-[background-color,transform] duration-200 hover:bg-surface active:scale-95";

  return (
    <section id="work" className="relative scroll-mt-[76px] overflow-hidden border-t border-border py-24 md:py-32">
      <Wrap>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <RevealTitle text="Products we have *shipped.*" className={`mt-6 ${titleCls}`} />
          </div>
          <div role="group" aria-label="Filter projects" className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0 lg:justify-end">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => pickFilter(f)}
                aria-pressed={filter === f}
                className={`relative inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full px-4 text-[14px] transition-colors ${
                  filter === f ? "text-on-primary" : "text-text-muted hover:text-text-heading"
                }`}
              >
                {filter === f && (
                  <motion.span layoutId="work-filter" className="absolute inset-0 rounded-full bg-text-heading" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                )}
                <span className="relative">{f}</span>
                <span className={`relative text-[12px] tabular-nums ${filter === f ? "text-on-primary/60" : "text-text-subtle"}`}>{count(f)}</span>
              </button>
            ))}
          </div>
        </div>
      </Wrap>

      {/* 3D showcase: drag, swipe, use the arrows or press left/right */}
      <div
        className="relative mx-auto mt-14 w-full max-w-[1920px] md:mt-20"
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "Enter") open(current);
        }}
      >
        <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2F66F0]/15 blur-3xl" />
        <motion.div
          className="relative mx-auto aspect-[3/2] w-[82%] cursor-grab active:cursor-grabbing sm:w-[64%] lg:w-[52%] xl:w-[46%]"
          style={{ perspective: 1600, transformStyle: "preserve-3d" }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragStart={() => {
            dragged.current = true;
          }}
          onDragEnd={(_, info) => {
            setTimeout(() => {
              dragged.current = false;
            }, 0);
            if (info.offset.x < -60 || info.velocity.x < -400) move(1);
            else if (info.offset.x > 60 || info.velocity.x > 400) move(-1);
          }}
        >
          {list.map((p, i) => {
            let offset = i - index;
            // wrap around so the nearest copy is used
            if (offset > list.length / 2) offset -= list.length;
            if (offset < -list.length / 2) offset += list.length;
            const pos = coverflow(offset, narrow);
            const isCurrent = offset === 0;
            return (
              <motion.button
                key={p.name}
                type="button"
                aria-label={isCurrent ? `Open ${p.name} details` : `Show ${p.name}`}
                tabIndex={isCurrent ? 0 : -1}
                onClick={() => {
                  if (dragged.current) return;
                  if (isCurrent) open(p);
                  else go(i);
                }}
                className="group absolute inset-0 overflow-hidden rounded-2xl bg-surface shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]"
                initial={false}
                animate={{ x: pos.x, rotateY: pos.rotateY, scale: pos.scale, z: pos.z, opacity: pos.opacity }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 22 }}
                style={{ zIndex: pos.zIndex, pointerEvents: Math.abs(offset) > 2 ? "none" : "auto" }}
              >
                <img
                  src={p.image}
                  srcSet={`/projects/mobile/${p.image.split("/").pop()} 600w, ${p.image} 1024w`}
                  sizes="(min-width: 1024px) 50vw, 82vw"
                  alt={`${p.name}, ${p.kind}`}
                  width="1024"
                  height="683"
                  draggable={false}
                  loading={Math.abs(offset) <= 1 ? "eager" : "lazy"}
                  className="pointer-events-none h-full w-full select-none object-cover object-top"
                />
                {/* side cards are dimmed; the centre card invites a click */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 bg-bg transition-opacity duration-500 ${isCurrent ? "opacity-0" : "opacity-40"}`}
                />
                {isCurrent && (
                  <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-bg/85 px-4 py-2 text-[13px] text-text-heading opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    View case <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                )}
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      {/* Details of the centred project */}
      <Wrap>
        <div className="mx-auto mt-12 grid max-w-[1100px] gap-8 md:mt-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.name}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-text-subtle">
                <span className="font-mono tabular-nums text-text-heading">
                  {pad(index + 1)} <span className="text-text-subtle">/ {pad(list.length)}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>{current.industry}</span>
              </p>
              <h3 className="mt-4 font-display text-[clamp(36px,4.4vw,60px)] font-medium leading-[1] tracking-[-0.03em] text-text-heading">{current.name}</h3>
              <p className="mt-3 text-[17px] text-text-muted">{current.kind}</p>
              {firstSentence && <p className="mt-5 max-w-[620px] text-[16px] leading-relaxed text-text">{firstSentence}.</p>}
              {result && (
                <p className="mt-5 inline-flex items-center gap-2 text-[15px] text-text-heading">
                  <Check className="h-4 w-4" strokeWidth={2.2} /> {result}
                </p>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-3">
            <button type="button" onClick={() => move(-1)} aria-label="Previous project" className={arrowBtn}>
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Next project" className={arrowBtn}>
              <ArrowRight className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => open(current)} className={`${btnPrimary} ml-2 whitespace-nowrap`}>
              View case <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* progress: one segment per project */}
        <div className="mx-auto mt-10 flex max-w-[1100px] gap-1.5" aria-hidden="true">
          {list.map((p, i) => (
            <button
              key={p.name}
              type="button"
              tabIndex={-1}
              onClick={() => go(i)}
              className="group relative h-6 flex-1"
            >
              <span className={`absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full transition-colors duration-300 ${i === index ? "bg-text-heading" : "bg-border-strong group-hover:bg-text-subtle"}`} />
            </button>
          ))}
        </div>
        <p className="mx-auto mt-3 max-w-[1100px] text-[13px] text-text-subtle">Drag, swipe or use the arrow keys to browse. Click the centre project for the full case.</p>
      </Wrap>

      <ProjectDialog
        item={openIdx < 0 ? null : list[openIdx]}
        next={openIdx < 0 ? null : list[(openIdx + 1) % list.length]}
        position={openIdx + 1}
        total={list.length}
        onClose={() => setOpenName(null)}
        onPrev={() => step(-1)}
        onNext={() => step(1)}
        onContact={() => {
          setOpenName(null);
          trackGAEvent("contact_click", { button_text: "Start a similar project" });
          setTimeout(() => {
            const el = document.getElementById("contact");
            if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: "smooth" });
          }, 250);
        }}
      />
    </section>
  );
}

/* ---------- SERVICES ---------- */
// Written for readers without a technical background. Each "gets" line matches a deliverable on the service page.
const services = [
  {
    slug: "web-development",
    name: "Websites & web apps",
    desc: "Fast, secure websites and online tools that your customers and team use every day.",
    gets: ["A complete website or web app, built and launched for you", "Tested automatically, so updates do not break things", "All the code and instructions handed over to you"],
    goodFor: "Customer portals, booking systems, company tools",
    icon: AppWindow,
  },
  {
    slug: "mobile-development",
    name: "Mobile apps",
    desc: "An app for your customers' phones, built once and released on both iPhone and Android.",
    gets: ["One app that works on iPhone and Android", "Notifications that bring customers back", "We prepare it for the App Store and Google Play"],
    goodFor: "Delivery, booking and loyalty apps",
    icon: Smartphone,
  },
  {
    slug: "saas-development",
    name: "Online software you can sell (SaaS)",
    desc: "Turn your idea into online software that customers sign up for and pay for every month.",
    gets: ["Sign-up, secure login and monthly billing", "Each customer's data kept separate and private", "An admin panel to manage customers and plans"],
    goodFor: "Subscription products and member platforms",
    icon: Layers,
  },
  {
    slug: "ai-solutions",
    name: "AI & automation",
    desc: "Let AI take on repetitive work, such as answering questions or sorting documents, so your team can focus on what matters.",
    gets: ["Assistants that answer questions using your own documents", "Tasks that run on their own with little manual work", "A clear view of what the AI costs and how it performs"],
    goodFor: "Customer support, paperwork, lead follow-up",
    icon: BrainCircuit,
  },
  {
    slug: "cloud-solutions",
    name: "Hosting & cloud setup",
    desc: "Keep your software online, secure and quick, with monitoring that spots problems early.",
    gets: ["Hosting on trusted platforms such as AWS or Google Cloud", "Alerts that warn us before small issues become outages", "Advice to bring your monthly hosting bill down"],
    goodFor: "Apps that must stay online and fast",
    icon: Cloud,
  },
  {
    slug: "startup-mvp",
    name: "Launch your first version (MVP)",
    desc: "Get a working first version in front of real users quickly, then improve it based on what they tell you.",
    gets: ["A working first version in 6 to 10 weeks", "A landing page plus the main thing your product does", "Launched live, with all the code handed over to you"],
    goodFor: "Founders testing a new idea",
    icon: Rocket,
  },
];
type ServiceItem = (typeof services)[number];

function ServiceCell({ s, i }: { s: ServiceItem; i: number }) {
  const Icon = s.icon;


  return (
    <motion.li {...reveal} transition={{ ...reveal.transition, delay: (i % 3) * 0.08 }} className="border-t border-border-strong">
      <Link
        to="/services/$slug"
        params={{ slug: s.slug }}
        onClick={() => trackGAEvent("service_click", { button_text: s.name, page: `/services/${s.slug}` })}
        className="group relative flex h-full flex-col pt-8"
      >
        <div className="relative flex items-start justify-between">
          <Icon className="h-7 w-7 text-text-heading transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.4} />
          <span className="font-mono text-[12px] tabular-nums text-text-subtle">{pad(i + 1)}</span>
        </div>

        <h3 className="relative mt-8 font-display text-[28px] font-medium leading-[1.08] tracking-[-0.03em] text-text-heading transition-transform duration-500 group-hover:translate-x-1 md:text-[30px] xl:text-[34px]">{s.name}</h3>
        <p className="relative mt-3 text-[15px] leading-relaxed text-text-muted">{s.desc}</p>

        <div className="relative mt-7">
          <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-text-subtle">What you get</p>
          <ul className="mt-4 space-y-3">
            {s.gets.map((d) => (
              <li key={d} className="flex gap-2.5 text-[15px] leading-snug text-text">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-text-heading" strokeWidth={2} />
                {d}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mt-auto flex items-end justify-between gap-4 pt-8">
          <p className="text-[14px] leading-snug text-text-muted">
            <span className="text-text-subtle">Good for: </span>
            {s.goodFor}
          </p>
          <ArrowRight className="h-5 w-5 shrink-0 text-text-subtle transition-[color,transform] duration-300 group-hover:translate-x-1 group-hover:text-text-heading" />
        </div>
      </Link>
    </motion.li>
  );
}

export function Services() {
  return (
    <Section id="services">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-20">
        <div>
          <Eyebrow>What we do</Eyebrow>
          <RevealTitle text="Six things, done *properly.*" className={`mt-6 ${titleCls}`} />
        </div>
        <motion.p {...reveal} className="max-w-[440px] text-base leading-relaxed text-text-muted lg:justify-self-end">
          No jargon. Each service says what you get in plain words. Open one for the full details, or simply tell us your problem and we will suggest the right fit.
        </motion.p>
      </div>

      <ul className="mt-14 grid gap-x-12 gap-y-16 sm:grid-cols-2 md:mt-20 xl:grid-cols-3">
        {services.map((s, i) => (
          <ServiceCell key={s.slug} s={s} i={i} />
        ))}
      </ul>

      <motion.div {...reveal} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[15px] text-text-muted">Not sure which one fits? Tell us what you are building and we will suggest a plan.</p>
        <a
          href="#contact"
          onClick={(e) => {
            const el = document.getElementById("contact");
            if (!el) return;
            e.preventDefault();
            window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: "smooth" });
            trackGAEvent("contact_click", { button_text: "Services not sure" });
          }}
          className={btnSecondary}
        >
          Talk to the team <ArrowRight className="h-4 w-4" />
        </a>
      </motion.div>
    </Section>
  );
}

/* ---------- INDUSTRIES ---------- */
// `work` lists the real projects we have shipped in or next to each industry.
const industries = [
  { slug: "saas", name: "SaaS", icon: Cpu, work: ["Cortex Mesh", "Synthwave"] },
  { slug: "ecommerce", name: "E-commerce", icon: ShoppingBag, work: ["EduCart"] },
  { slug: "education", name: "Education", icon: GraduationCap, work: ["MockAI"] },
  { slug: "fintech", name: "FinTech", icon: Landmark, work: ["NeuralPay"] },
  { slug: "hospitality", name: "Hospitality", icon: UtensilsCrossed, work: ["FrameGrill Hub", "Oh My Fries"] },
  { slug: "retail", name: "Retail", icon: Store, work: ["ApexInventory Hub"] },
  { slug: "logistics", name: "Logistics", icon: Truck, work: ["ApexInventory Hub"] },
  { slug: "real-estate", name: "Real Estate", icon: Building2, work: ["EdilVista"] },
  { slug: "healthcare", name: "Healthcare", icon: HeartPulse, work: [] },
  { slug: "startups", name: "Startups", icon: Rocket, work: [] },
  { slug: "professional-services", name: "Professional Services", icon: Briefcase, work: [] },
  { slug: "nonprofits", name: "Nonprofits", icon: HeartHandshake, work: [] },
];

export function Industries() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = industries[active];
  const data = industryData.find((x) => x.slug === current.slug);
  const CurrentIcon = current.icon;

  return (
    <Section id="industries">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-20">
        <div>
          <Eyebrow>Industries</Eyebrow>
          <RevealTitle text="Built for the businesses *we know.*" className={`mt-6 max-w-[900px] ${titleCls}`} />
        </div>
        <motion.p {...reveal} className="max-w-[440px] text-base leading-relaxed text-text-muted lg:justify-self-end">
          Twelve sectors where we understand the workflows, the users and the edge cases before the first meeting.
        </motion.p>
      </div>

      <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14 xl:gap-20">
        {/* Industry tiles */}
        <ul className="grid border-t border-border sm:grid-cols-2 sm:gap-x-10">
          {industries.map((ind, i) => {
            const Icon = ind.icon;
            const isActive = i === active;
            return (
              <motion.li key={ind.slug} {...reveal} transition={{ ...reveal.transition, delay: (i % 2) * 0.05 }} className="border-b border-border">
                <Link
                  to="/industries/$slug"
                  params={{ slug: ind.slug }}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => trackGAEvent("industry_click", { button_text: ind.name, page: `/industries/${ind.slug}` })}
                  className="group relative flex items-center gap-4 py-5"
                >
                  <Icon
                    className={`h-5 w-5 shrink-0 transition-colors duration-300 ${isActive ? "text-text-subtle lg:text-text-heading" : "text-text-subtle group-hover:text-text-heading"}`}
                    strokeWidth={1.5}
                  />
                  <span
                    className={`flex-1 font-display text-[20px] font-medium leading-tight tracking-[-0.02em] transition-[color,transform] duration-300 md:text-[24px] ${
                      isActive ? "text-text-muted group-hover:text-text-heading lg:translate-x-1 lg:text-text-heading" : "text-text-muted group-hover:text-text-heading"
                    }`}
                  >
                    {ind.name}
                  </span>
                  <ArrowUpRight
                    className={`h-4 w-4 shrink-0 text-text-heading transition-[opacity,transform] duration-300 ${isActive ? "opacity-0 group-hover:opacity-100 lg:opacity-100" : "opacity-0 group-hover:opacity-100"} group-hover:-translate-y-0.5 group-hover:translate-x-0.5`}
                  />
                </Link>
              </motion.li>
            );
          })}
        </ul>

        {/* Desktop: what we build for the industry under the cursor */}
        <div className="hidden lg:block">
          <div className="sticky top-[110px] border-t border-border-strong pt-8">
            <motion.div
              key={current.slug}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              aria-live="polite"
            >
              <div className="flex items-center justify-between">
                <CurrentIcon className="h-7 w-7 text-text-heading" strokeWidth={1.4} />
                <span className="font-mono text-[12px] tabular-nums text-text-subtle">
                  {pad(active + 1)} / {pad(industries.length)}
                </span>
              </div>
              <h3 className="mt-8 font-display text-[36px] font-medium leading-[1.05] tracking-[-0.03em] text-text-heading xl:text-[42px]">
                {data?.title ?? current.name}
              </h3>

              {data && data.useCases.length > 0 && (
                <div className="mt-8">
                  <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-text-subtle">What we build</p>
                  <ul className="mt-4 border-t border-border">
                    {data.useCases.slice(0, 4).map((u) => (
                      <li key={u.title} className="flex items-center gap-3 border-b border-border py-3 text-[15px] text-text">
                        <Check className="h-4 w-4 shrink-0 text-text-subtle" strokeWidth={2} />
                        {u.title}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {current.work.length > 0 && (
                <div className="mt-8">
                  <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-text-subtle">Related work</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {current.work.map((w) => (
                      <span key={w} className="rounded-full border border-border-strong px-3 py-1.5 text-[13px] text-text">{w}</span>
                    ))}
                  </div>
                </div>
              )}

              <Link
                to="/industries/$slug"
                params={{ slug: current.slug }}
                onClick={() => trackGAEvent("industry_click", { button_text: `${current.name} card`, page: `/industries/${current.slug}` })}
                className="group/link mt-10 inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-text-heading"
              >
                Explore {current.name.toLowerCase()}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------- HOW WE WORK ---------- */
// Plain-language version of the process on the Reliability page.
const processSteps = [
  { title: "Understand", text: "We learn how your business works and agree on what success looks like.", gets: "A free consultation" },
  { title: "Plan", text: "We map out what to build, how long it will take and what it will cost, before any work starts.", gets: "A clear scope, timeline and quote" },
  { title: "Build", text: "We build in two-week rounds, so you see real progress and can give feedback as we go.", gets: "Regular updates you can try yourself" },
  { title: "Launch", text: "We test everything carefully and release it live without disrupting your business.", gets: "A live product, tested and monitored" },
  { title: "Support", text: "We stay on after launch to fix, improve and grow your product with you.", gets: "Ongoing help whenever you need it" },
];

export function HowWeWork() {
  const rowRef = useRef<HTMLDivElement>(null);
  const colRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress: rowProgress } = useScroll({ target: rowRef, offset: ["start 85%", "end 60%"] });
  const { scrollYProgress: colProgress } = useScroll({ target: colRef, offset: ["start 70%", "end 60%"] });
  const scaleX = useTransform(rowProgress, [0, 1], [0, 1]);
  const scaleY = useTransform(colProgress, [0, 1], [0, 1]);

  return (
    <Section id="process">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-20">
        <div>
          <Eyebrow>How we work</Eyebrow>
          <RevealTitle text="Five steps, *no surprises.*" className={`mt-6 ${titleCls}`} />
        </div>
        <motion.p {...reveal} className="max-w-[440px] text-base leading-relaxed text-text-muted lg:justify-self-end">
          Every project follows the same clear path, so you always know what is happening, what comes next and what you will receive.
        </motion.p>
      </div>

      {/* Desktop: horizontal steps joined by a line that draws as you scroll */}
      <div ref={rowRef} className="relative mt-20 hidden [--g:32px] lg:block xl:[--g:40px]">
        <span aria-hidden="true" className="absolute left-0 top-[88px] h-px w-[calc((100%_+_var(--g))*0.8)] bg-border" />
        <motion.span aria-hidden="true" style={{ scaleX }} className="absolute left-0 top-[88px] h-px w-[calc((100%_+_var(--g))*0.8)] origin-left bg-text-heading" />

        <ol className="grid grid-cols-5 gap-[var(--g)]">
          {processSteps.map((s, i) => (
            <motion.li key={s.title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.1 }} className="flex flex-col">
              <p className="flex h-16 items-end font-display text-[44px] font-medium leading-none tracking-[-0.04em] text-text-subtle tabular-nums xl:text-[56px]">
                {pad(i + 1)}
              </p>
              <div className="relative mt-6 h-px">
                <span aria-hidden="true" className="absolute -top-[5px] left-0 h-[11px] w-[11px] rounded-full border border-text-heading bg-bg" />
              </div>
              <h3 className="mt-10 font-display text-[26px] font-medium leading-tight tracking-[-0.02em] text-text-heading xl:text-[30px]">{s.title}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-text-muted">{s.text}</p>
              <p className="mt-6 flex items-start gap-2 border-t border-border pt-4 text-[14px] leading-snug text-text">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-text-heading" strokeWidth={2} />
                {s.gets}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>

      {/* Phones and tablets: vertical steps */}
      <ol ref={colRef} className="relative mt-14 pl-10 md:mt-20 md:pl-14 lg:hidden">
        <span aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-px bg-border" />
        <motion.span aria-hidden="true" style={{ scaleY }} className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-text-heading" />
        {processSteps.map((s, i) => (
          <motion.li key={s.title} {...reveal} className="relative pb-12 last:pb-0">
            <span aria-hidden="true" className="absolute -left-10 top-2 h-[11px] w-[11px] rounded-full border border-text-heading bg-bg md:-left-14" />
            <p className="font-mono text-[13px] tabular-nums text-text-subtle">Step {pad(i + 1)}</p>
            <h3 className="mt-2 font-display text-[28px] font-medium leading-tight tracking-[-0.02em] text-text-heading md:text-[34px]">{s.title}</h3>
            <p className="mt-2 max-w-[520px] text-base leading-relaxed text-text-muted">{s.text}</p>
            <p className="mt-4 flex items-start gap-2 text-[15px] text-text">
              <Check className="mt-1 h-4 w-4 shrink-0 text-text-heading" strokeWidth={2} />
              {s.gets}
            </p>
          </motion.li>
        ))}
      </ol>

      {/* Step one starts here */}
      <motion.div
        {...reveal}
        className="mt-16 flex flex-col gap-6 border-t border-border-strong pt-10 sm:flex-row sm:items-center sm:justify-between md:mt-20"
      >
        <div>
          <p className="font-display text-[26px] font-medium leading-tight tracking-[-0.02em] text-text-heading md:text-[32px]">Ready for step one?</p>
          <p className="mt-2 text-[15px] text-text-muted">Tell us what you are building. The first consultation is free.</p>
        </div>
        <a href="#contact" onClick={(e) => scrollToContact(e, "Process step one")} className={`${btnPrimary} shrink-0`}>
          Start a project <ArrowRight className="h-4 w-4" />
        </a>
      </motion.div>
    </Section>
  );
}

/* ---------- TEAM ---------- */
type TeamLink = { label: "LinkedIn" | "GitHub" | "Portfolio"; href: string };
const team: { name: string; role: string; image: string; transform: string; objectPosition: string; links: TeamLink[] }[] = [
  {
    name: "Syed Asjad Abbas",
    role: "CEO & Founder",
    image: imgAsjad,
    transform: "scale(1.3) translateY(10%)",
    objectPosition: "center top",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/syed-asjad-abbas/" },
      { label: "GitHub", href: "https://github.com/syedasjadabbas" },
      { label: "Portfolio", href: "https://www.syedasjadabbas.dev/" },
    ],
  },
  {
    name: "Rana Asad Ur Rehman",
    role: "Co-Founder & Full Stack Developer",
    image: imgAsad,
    transform: "none",
    objectPosition: "center top",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/rana-asad-ur-rahman-0a2457339/" },
      { label: "GitHub", href: "https://github.com/asad-rana306" },
      { label: "Portfolio", href: "https://www.ranaasad.dev/" },
    ],
  },
  {
    name: "Ahsan Rashid",
    role: "AI Automation Engineer",
    image: imgAhsan,
    transform: "none",
    objectPosition: "center top",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/ahsan-rashid-niazi/" },
      { label: "GitHub", href: "https://github.com/ahsanakn1041" },
    ],
  },
  {
    name: "Hassan Kazmi",
    role: "Managing Partner · Data & Intelligence Lead",
    image: imgHassan,
    transform: "none",
    objectPosition: "center top",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/hassan-kazmi-544892340/" },
      { label: "GitHub", href: "https://github.com/hassanaleee" },
    ],
  },
];

const teamLinkIcon = { LinkedIn: Linkedin, GitHub: Github, Portfolio: Globe } as const;

export function Team() {
  return (
    <Section id="team">
      <div className="mb-16 md:mb-24">
        <Eyebrow>Team</Eyebrow>
        <RevealTitle text="The people behind *the work.*" className={`mt-6 ${titleCls}`} />
      </div>
      <div className="grid grid-cols-2 gap-x-5 gap-y-14 lg:grid-cols-4 lg:gap-8">
        {team.map((m, i) => (
          <motion.div key={m.name} {...reveal} transition={{ ...reveal.transition, delay: i * 0.1 }} className="group">
            <HoverTilt className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface ring-1 ring-border transition-[box-shadow] duration-500 group-hover:shadow-[0_30px_60px_-20px_rgba(47,102,240,0.45)] group-hover:ring-border-strong">
              <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]">
                <img
                  src={m.image}
                  alt={`Portrait of ${m.name}`}
                  loading="lazy"
                  decoding="async"
                  width="400"
                  height="500"
                  style={{ transform: m.transform, objectPosition: m.objectPosition }}
                  className="h-full w-full object-cover"
                />
              </div>
              {/* soft light sweep and bottom shade on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent_30%,rgba(255,255,255,0.18)_50%,transparent_70%)] transition-transform duration-1000 ease-out group-hover:translate-x-full"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </HoverTilt>
            <h3 className="mt-6 font-display font-medium tracking-[-0.03em] text-[22px] leading-tight text-text-heading sm:text-[26px] md:text-[30px]">{m.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">{m.role}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {m.links.map((l) => {
                const Icon = teamLinkIcon[l.label];
                return (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${m.name} on ${l.label}`}
                      onClick={() => trackGAEvent(l.label === "LinkedIn" ? "linkedin_click" : "contact_click", { button_text: `${m.name} ${l.label}` })}
                      title={l.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-text-muted transition-[color,background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-text-heading hover:bg-text-heading hover:text-on-primary"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- MORE PAGES ---------- */
const morePages = [
  { to: "/founder", title: "A word from the founder", desc: "Why Zeploy exists and what we hold ourselves to." },
  { to: "/reliability", title: "Reliability", desc: "How we build, test, ship and support systems that stay up." },
  { to: "/faq", title: "FAQ", desc: "Timelines, technologies, support and how to get started." },
] as const;

export function MorePages() {
  return (
    <Section id="more">
      <div className="mb-14 md:mb-20">
        <Eyebrow>Get to know us</Eyebrow>
        <RevealTitle text="More about *Zeploy.*" className={`mt-6 ${titleCls}`} />
      </div>
      <div className="grid border-t border-border md:grid-cols-3">
        {morePages.map((m, i) => (
          <motion.div key={m.to} {...reveal} transition={{ ...reveal.transition, delay: (i % 2) * 0.08 }} className={`border-b border-border md:px-8 md:first:pl-0 md:last:pr-0 ${i < morePages.length - 1 ? "md:border-r" : ""}`}>
            <Link
              to={m.to}
              onClick={() => trackGAEvent("page_link_click", { button_text: m.title, page: m.to })}
              className="group flex items-start justify-between gap-6 py-10"
            >
              <span>
                <span className="block font-display text-[30px] font-medium leading-tight tracking-[-0.03em] text-text-heading transition-transform duration-500 group-hover:translate-x-2 md:text-[40px]">
                  {m.title}
                </span>
                <span className="mt-3 block max-w-[420px] text-base leading-relaxed text-text-muted">{m.desc}</span>
              </span>
              <ArrowUpRight className="mt-3 h-6 w-6 shrink-0 text-text-subtle transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-text-heading" />
            </Link>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- CONTACT ---------- */
const field =
  "w-full rounded-xl border border-border-strong bg-bg px-4 py-3.5 text-[16px] text-text-heading placeholder:text-text-subtle/70 transition-colors hover:border-text-subtle focus:border-text-heading focus:outline-none focus:ring-0";

const projectTypes = ["Website or web app", "Mobile app", "SaaS product", "AI & automation", "Hosting & cloud", "First version (MVP)", "Not sure yet"];
const budgets = ["Under $5k", "$5k to $15k", "$15k to $50k", "$50k+", "Not sure yet"];

const nextSteps = [
  { title: "We read your message", text: "Someone from the team reads it and replies to you personally." },
  { title: "A free consultation", text: "A short call to understand your business and what you need." },
  { title: "A clear plan", text: "Scope, timeline and quote, so you can decide with confidence." },
];

const formSection = "flex items-center gap-2.5 text-[15px] font-medium text-text-heading";
const fieldIcon = "pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-text-subtle";
const iconField = `${field} pl-12`;
const typeIcons: Record<string, typeof AppWindow> = {
  "Website or web app": AppWindow,
  "Mobile app": Smartphone,
  "SaaS product": Layers,
  "AI & automation": BrainCircuit,
  "Hosting & cloud": Cloud,
  "First version (MVP)": Rocket,
  "Not sure yet": CircleHelp,
};

export function Contact({ projectType = "", title = "Have a project *in mind?*" }: { projectType?: string; title?: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const empty = { name: "", email: "", company: "", budget: "", type: projectType, message: "" };
  const [formData, setFormData] = useState(empty);
  const [sentTo, setSentTo] = useState({ name: "", email: "" });
  const set = (k: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setFormData((f) => ({ ...f, [k]: value }));
  };
  const toggle = (k: "type" | "budget", v: string) => setFormData((f) => ({ ...f, [k]: f[k] === v ? "" : v }));
  // A detail page can pass its own project type; show it as an extra choice.
  const typeChoices = projectType && !projectTypes.includes(projectType) ? [projectType, ...projectTypes] : projectTypes;
  const steps = [formData.name, formData.email, formData.type, formData.budget, formData.message];
  const filled = steps.filter(Boolean).length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const response = await fetch("https://formspree.io/f/mykavaol", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setStatus("success");
        setSentTo({ name: formData.name, email: formData.email });
        trackGAEvent("form_submit", { button_text: "Send enquiry", budget: formData.budget, project_type: formData.type, page: window.location.pathname });
        setFormData(empty);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section id="contact" className="md:py-40">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        {/* Left: invitation, what happens next, direct contact */}
        <div>
          <Eyebrow>Contact</Eyebrow>
          <RevealTitle text={title} className="mt-6 font-display text-[clamp(40px,6vw,84px)] font-medium leading-[0.98] tracking-[-0.03em] text-text-heading" />
          <motion.p {...reveal} className="mt-7 max-w-[440px] text-lg leading-relaxed text-text-muted">
            Tell us what you are building. You do not need a technical brief, just a few lines in your own words.
          </motion.p>

          <motion.div {...reveal} className="mt-12">
            <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-text-subtle">What happens next</p>
            <ol className="mt-5 space-y-5">
              {nextSteps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-strong font-mono text-[12px] text-text-heading">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-[16px] font-medium text-text-heading">{s.title}</p>
                    <p className="mt-0.5 text-[15px] leading-relaxed text-text-muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>

          <motion.div {...reveal} className="mt-12 border-t border-border">
            <a
              href={`mailto:${EMAIL}`}
              onClick={() => {
                trackGAEvent("email_click", { button_text: "Contact email" });
                trackGAEvent("contact_click", { button_text: "Contact email" });
              }}
              className="group flex items-center gap-4 border-b border-border py-5"
            >
              <Mail className="h-5 w-5 shrink-0 text-text-subtle transition-colors group-hover:text-text-heading" strokeWidth={1.6} />
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] text-text-subtle">Email us</span>
                <span className="block truncate text-[15px] font-medium text-text-heading">{EMAIL}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-text-heading" />
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackGAEvent("whatsapp_click", { button_text: "Contact WhatsApp" });
                trackGAEvent("book_call_click", { button_text: "Contact WhatsApp" });
              }}
              className="group flex items-center gap-4 border-b border-border py-5"
            >
              <MessageCircle className="h-5 w-5 shrink-0 text-text-subtle transition-colors group-hover:text-text-heading" strokeWidth={1.6} />
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] text-text-subtle">Prefer to chat?</span>
                <span className="block text-[15px] font-medium text-text-heading">Message on WhatsApp</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-text-heading" />
            </a>
          </motion.div>
        </div>

        {/* Right: the form */}
        <motion.div {...reveal} className="lg:border-l lg:border-border lg:pl-12 xl:pl-20">
          {status === "success" ? (
            <div role="status" aria-live="polite" className="flex min-h-[520px] flex-col items-start justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-text-heading text-on-primary">
                <Check className="h-6 w-6" strokeWidth={2.5} />
              </span>
              <p className="mt-8 font-display text-[36px] font-medium leading-tight tracking-[-0.03em] text-text-heading md:text-[44px]">
                Thank you{sentTo.name ? `, ${sentTo.name.split(" ")[0]}` : ""}.
              </p>
              <p className="mt-4 max-w-[420px] text-[16px] leading-relaxed text-text-muted">
                Your enquiry has been sent. We will reply to <span className="text-text-heading">{sentTo.email}</span> to arrange a free consultation.
              </p>
              <button type="button" onClick={() => setStatus("idle")} className={`${btnSecondary} mt-10`}>
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-10">
              {/* Header with progress */}
              <div>
                <div className="flex items-end justify-between gap-6">
                  <div>
                    <p className="font-display text-[28px] font-medium tracking-[-0.02em] text-text-heading">Start a project</p>
                    <p className="mt-1 text-[14px] text-text-subtle">Takes about two minutes.</p>
                  </div>
                  <p className="shrink-0 font-mono text-[12px] tabular-nums text-text-subtle" aria-live="polite">
                    {filled}/{steps.length} answered
                  </p>
                </div>
                <div className="mt-5 h-1 overflow-hidden rounded-full bg-border">
                  <div className="h-full rounded-full bg-text-heading transition-[width] duration-500 ease-out" style={{ width: `${(filled / steps.length) * 100}%` }} />
                </div>
              </div>

              {/* 01 About you */}
              <fieldset className="grid gap-5">
                <legend className={formSection}>
                  <span className="font-mono text-text-subtle">01</span> About you
                </legend>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="sr-only">Your name (required)</span>
                    <span className="relative block">
                      <User className={fieldIcon} />
                      <input required value={formData.name} onChange={set("name")} type="text" autoComplete="name" placeholder="Your name *" className={iconField} />
                    </span>
                  </label>
                  <label className="block">
                    <span className="sr-only">Email (required)</span>
                    <span className="relative block">
                      <Mail className={fieldIcon} />
                      <input required value={formData.email} onChange={set("email")} type="email" autoComplete="email" placeholder="Email *" className={iconField} />
                    </span>
                  </label>
                </div>
                <label className="block">
                  <span className="sr-only">Company (optional)</span>
                  <span className="relative block">
                    <Building2 className={fieldIcon} />
                    <input value={formData.company} onChange={set("company")} type="text" autoComplete="organization" placeholder="Company (optional)" className={iconField} />
                  </span>
                </label>
              </fieldset>

              {/* 02 What you need */}
              <fieldset>
                <legend className={formSection}>
                  <span className="font-mono text-text-subtle">02</span> What do you need?
                </legend>
                <div className="mt-3 grid sm:grid-cols-2 sm:gap-x-8">
                  {typeChoices.map((t) => {
                    const Icon = typeIcons[t] ?? AppWindow;
                    const selected = formData.type === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => toggle("type", t)}
                        aria-pressed={selected}
                        className="group flex items-center gap-3 border-b border-border py-3.5 text-left"
                      >
                        <Icon className={`h-[18px] w-[18px] shrink-0 ${selected ? "text-text-heading" : "text-text-subtle group-hover:text-text-heading"}`} strokeWidth={1.6} />
                        <span className={`flex-1 text-[15px] ${selected ? "text-text-heading" : "text-text-muted group-hover:text-text-heading"}`}>{t}</span>
                        <span
                          className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border transition-colors ${
                            selected ? "border-text-heading bg-text-heading text-on-primary" : "border-border-strong group-hover:border-text-subtle"
                          }`}
                        >
                          {selected && <Check className="h-3 w-3" strokeWidth={3} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* 03 Budget */}
              <fieldset>
                <legend className={formSection}>
                  <span className="font-mono text-text-subtle">03</span> Rough budget
                </legend>
                <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border-strong bg-border-strong sm:grid-cols-3 xl:grid-cols-5">
                  {budgets.map((b, i) => {
                    const selected = formData.budget === b;
                    const isLast = i === budgets.length - 1;
                    return (
                      <button
                        key={b}
                        type="button"
                        onClick={() => toggle("budget", b)}
                        aria-pressed={selected}
                        className={`min-h-[48px] whitespace-nowrap px-3 text-[13.5px] transition-colors ${isLast ? "col-span-2 xl:col-span-1" : ""} ${
                          selected ? "bg-text-heading font-medium text-on-primary" : "bg-bg text-text-muted hover:bg-surface-hover hover:text-text-heading"
                        }`}
                      >
                        {b}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* 04 Details */}
              <fieldset>
                <legend className={formSection}>
                  <span className="font-mono text-text-subtle">04</span> Tell us about it
                </legend>
                <label className="mt-5 block">
                  <span className="sr-only">About the project (required)</span>
                  <textarea
                    required
                    value={formData.message}
                    onChange={set("message")}
                    rows={4}
                    maxLength={2000}
                    placeholder="What would you like to build, and what problem should it solve? *"
                    className={`${field} resize-none`}
                  />
                </label>
                <p className="mt-2 text-right font-mono text-[12px] text-text-subtle">{formData.message.length}/2000</p>
              </fieldset>

              {status === "error" && (
                <p role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-text-heading">
                  The enquiry could not be sent. Please try again, or email us at {EMAIL}.
                </p>
              )}

              <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex items-center gap-2 text-[13px] text-text-subtle">
                  <ShieldCheck className="h-4 w-4" strokeWidth={1.6} /> Free consultation. No commitment.
                </p>
                <button type="submit" disabled={status === "loading"} className={`${btnPrimary} shrink-0 whitespace-nowrap disabled:opacity-60`}>
                  {status === "loading" ? "Sending…" : (
                    <>
                      Send enquiry <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </Section>
  );
}

/* ---------- FOOTER ---------- */
const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/zeploy-tech/", event: "linkedin_click", Icon: Linkedin },
  { label: "Instagram", href: "https://www.instagram.com/zeploy.tech/", event: "instagram_click", Icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/zeploytech", event: "facebook_click", Icon: Facebook },
];

const footerSections = [
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "industries", label: "Industries" },
  { id: "process", label: "How we work" },
  { id: "team", label: "Team" },
  { id: "contact", label: "Contact" },
];

const footerHeading = "text-[12px] font-medium uppercase tracking-[0.2em] text-text-subtle";
const footerLink = "inline-flex min-h-[36px] items-center text-[15px] text-text-muted transition-colors hover:text-text-heading";

export function Footer() {
  const navigate = useNavigate();

  // Scroll to a homepage section, going to the homepage first when needed.
  const goToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const scroll = () => {
      const target = () => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY - (id === "top" ? 0 : 76) : null;
      };
      const top = target();
      if (top === null) return;
      window.scrollTo({ top, behavior: "smooth" });
      // Images loading during the scroll can shift the page; correct once it settles.
      setTimeout(() => {
        const t = target();
        if (t !== null && Math.abs(t - window.scrollY) > 4) window.scrollTo({ top: t, behavior: "smooth" });
      }, 900);
    };
    if (document.getElementById(id)) return scroll();
    if (id === "top") navigate({ to: "/" });
    else navigate({ to: "/", hash: id });
  };

  return (
    <footer className="overflow-hidden border-t border-border">
      {/* Call to action */}
      <Wrap className="py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className={footerHeading}>Have a project in mind?</p>
            <a
              href={`mailto:${EMAIL}`}
              onClick={() => trackGAEvent("contact_click", { button_text: "Footer email" })}
              className="group mt-6 inline-flex max-w-full items-center gap-4 font-display text-[30px] font-medium leading-tight tracking-[-0.03em] text-text-heading sm:text-[44px] lg:text-[60px] xl:text-[72px]"
            >
              <span className="truncate bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
                {EMAIL}
              </span>
              <ArrowUpRight className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 lg:h-12 lg:w-12" />
            </a>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a href="#contact" onClick={(e) => goToSection(e, "contact")} className={btnPrimary}>
              Start a project <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackGAEvent("whatsapp_click", { button_text: "Footer WhatsApp" })}
              className={btnSecondary}
            >
              WhatsApp us
            </a>
          </div>
        </div>
      </Wrap>

      {/* Link columns */}
      <div className="border-t border-border">
        <Wrap className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr_1fr] lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="/" onClick={(e) => goToSection(e, "top")} className="inline-flex items-center gap-3" aria-label="Zeploy Tech home">
              <img src="/logo-mark.webp" alt="" width="36" height="36" className="h-9 w-9 rounded-lg" />
              <span className="font-display text-[20px] tracking-[-0.02em] text-text-heading">
                <span className="font-semibold">Zeploy</span> <span className="text-text-muted">Tech</span>
              </span>
            </a>
            <p className="mt-5 max-w-[320px] text-[15px] leading-relaxed text-text-muted">
              We Deploy Your Vision. A software engineering studio building web platforms, mobile apps and AI systems.
            </p>
            <div className="mt-6 flex gap-2">
              {socials.map(({ label, href, event, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  onClick={() => trackGAEvent(event, { button_text: `${label} Footer` })}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-text-muted transition-colors hover:border-text-subtle hover:text-text-heading"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Sections">
            <p className={footerHeading}>Studio</p>
            <ul className="mt-5">
              {footerSections.map((l) => (
                <li key={l.id}>
                  <a href={`/#${l.id}`} onClick={(e) => goToSection(e, l.id)} className={footerLink}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <p className={footerHeading}>Services</p>
            <ul className="mt-5">
              {serviceData.map((s) => (
                <li key={s.slug}>
                  <Link to="/services/$slug" params={{ slug: s.slug }} className={footerLink}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Resources">
            <p className={footerHeading}>Resources</p>
            <ul className="mt-5">
              {morePages.map((m) => (
                <li key={m.to}>
                  <Link to={m.to} className={footerLink}>
                    {m.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className={footerHeading}>Contact</p>
            <ul className="mt-5">
              <li>
                <a href={`mailto:${EMAIL}`} className={`${footerLink} break-all`}>
                  {EMAIL}
                </a>
              </li>
              <li>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={footerLink}>
                  WhatsApp
                </a>
              </li>
              <li className="pt-2 text-[15px] text-text-subtle">Pakistan · Serving clients worldwide</li>
            </ul>
          </div>
        </Wrap>
      </div>

      {/* Wordmark */}
      <Wrap>
        <motion.p
          aria-hidden="true"
          initial={{ y: "35%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE }}
          className="-mb-[0.12em] select-none bg-gradient-to-b from-text-heading via-text-heading/70 to-text-heading/0 bg-clip-text font-display text-[calc(32.5vw_/_var(--page-zoom))] font-medium leading-[0.9] tracking-[-0.05em] text-transparent"
        >
          Zeploy
        </motion.p>
      </Wrap>

      <div className="border-t border-border">
        <Wrap className="flex flex-wrap items-center justify-between gap-4 py-6 text-sm text-text-subtle">
          <p>© {new Date().getFullYear()} Zeploy Tech. All rights reserved.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-text-heading"
          >
            Back to top
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border-strong transition-transform duration-300 group-hover:-translate-y-0.5">
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </button>
        </Wrap>
      </div>
    </footer>
  );
}
