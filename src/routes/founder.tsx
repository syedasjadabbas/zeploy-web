import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Code2, Github, Globe, Handshake, Layers, LifeBuoy, Linkedin } from "lucide-react";
import { PageBlock, PageShell } from "@/components/zeploy/Page";
import { CountUp, Eyebrow, RevealTitle, reveal, titleCls } from "@/components/zeploy/Home";
import { trackGAEvent } from "@/lib/analytics";
import imgAsjad from "@/assets/images/asjad.webp";
import imgAsad from "@/assets/images/asad.webp";

type FounderLink = { label: "LinkedIn" | "GitHub" | "Portfolio"; href: string };
const linkIcon = { LinkedIn: Linkedin, GitHub: Github, Portfolio: Globe } as const;

const founders: { name: string; role: string; image: string; transform: string; links: FounderLink[] }[] = [
  {
    name: "Syed Asjad Abbas",
    role: "CEO & Founder",
    image: imgAsjad,
    transform: "scale(1.3) translateY(10%)",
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
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/rana-asad-ur-rahman-0a2457339/" },
      { label: "GitHub", href: "https://github.com/asad-rana306" },
      { label: "Portfolio", href: "https://www.ranaasad.dev/" },
    ],
  },
];

// The same commitments listed on the Reliability page, in plain words.
const principles = [
  { icon: Code2, title: "You own everything", text: "The code, the designs and the product are yours from day one." },
  { icon: Handshake, title: "You talk to the builders", text: "A direct line to the people writing your software, not a chain of managers." },
  { icon: Layers, title: "Built to grow", text: "Designed for the business you will have in two years, not just the demo." },
  { icon: LifeBuoy, title: "We stay after launch", text: "Monitoring, fixes and new features once your product is live." },
];

const stats = [
  { value: "50+", label: "Projects shipped" },
  { value: "30+", label: "Clients" },
  { value: "6", label: "Countries served" },
];

export const Route = createFileRoute("/founder")({
  head: () => ({
    meta: [
      { title: "A Word from the Founder | Zeploy Tech" },
      { name: "description", content: "Why Zeploy Tech exists and how we work, in the words of our founders." },
      { property: "og:title", content: "A Word from the Founder | Zeploy Tech" },
      { property: "og:url", content: "https://www.zeploy.tech/founder" },
    ],
    links: [{ rel: "canonical", href: "https://www.zeploy.tech/founder" }],
  }),
  component: FounderPage,
});

function ProfileLinks({ name, links }: { name: string; links: FounderLink[] }) {
  return (
    <ul className="flex gap-2">
      {links.map((l) => {
        const Icon = linkIcon[l.label];
        return (
          <li key={l.label}>
            <a
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} on ${l.label}`}
              title={l.label}
              onClick={() => trackGAEvent(l.label === "LinkedIn" ? "linkedin_click" : "contact_click", { button_text: `${name} ${l.label}` })}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-text-muted transition-[color,background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-text-heading hover:bg-text-heading hover:text-on-primary"
            >
              <Icon className="h-4 w-4" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function FounderPage() {
  const ceo = founders[0];

  return (
    <PageShell eyebrow="A word from the founder" title="Why we *build.*">
      {/* The note */}
      <PageBlock>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <motion.figure {...reveal} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-surface ring-1 ring-border">
              <img
                src={ceo.image}
                alt={`Portrait of ${ceo.name}`}
                width="640"
                height="800"
                style={{ transform: ceo.transform, objectPosition: "center top" }}
                className="h-full w-full object-cover"
              />
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/80 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-6">
                <span className="block font-display text-[24px] font-medium tracking-[-0.02em] text-text-heading">{ceo.name}</span>
                <span className="mt-1 block text-sm text-text-muted">{ceo.role}, Zeploy Tech</span>
              </figcaption>
            </div>
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-10 -left-10 -z-10 h-56 w-56 rounded-full bg-[#2F66F0]/20 blur-3xl" />
          </motion.figure>

          <motion.div {...reveal}>
            <span aria-hidden="true" className="block font-display text-[120px] leading-[0.6] text-text-subtle/40 md:text-[160px]">
              “
            </span>
            <blockquote className="mt-4">
              <p className="font-display text-[30px] font-medium leading-[1.2] tracking-[-0.02em] text-text-heading md:text-[42px] xl:text-[50px]">
                At Zeploy, our goal is simple: build software that solves real business problems.
              </p>
              <p className="mt-6 max-w-[620px] text-lg leading-relaxed text-text-muted md:text-xl">
                We focus on scalable systems, modern technology, and long-term value for every client we work with.
              </p>
            </blockquote>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-6">
              <div>
                <p className="font-display text-[20px] font-medium tracking-[-0.02em] text-text-heading">{ceo.name}</p>
                <p className="mt-1 text-sm text-text-subtle">{ceo.role}</p>
              </div>
              <ProfileLinks name={ceo.name} links={ceo.links} />
            </div>
          </motion.div>
        </div>
      </PageBlock>

      {/* What we hold ourselves to */}
      <PageBlock>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-20">
          <div>
            <Eyebrow>Our promise</Eyebrow>
            <RevealTitle text="What we hold *ourselves to.*" className={`mt-6 ${titleCls}`} />
          </div>
          <motion.p {...reveal} className="max-w-[440px] text-base leading-relaxed text-text-muted lg:justify-self-end">
            Four commitments every client gets, whatever the size of the project.
          </motion.p>
        </div>
        <ul className="mt-14 grid border-l border-t border-border sm:grid-cols-2 md:mt-20 xl:grid-cols-4">
          {principles.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.li
                key={p.title}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.08 }}
                className="group border-b border-r border-border p-7 transition-colors duration-300 hover:bg-surface/60 md:p-9"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-border-strong bg-surface text-text-heading transition-transform duration-500 group-hover:-translate-y-1">
                    <Icon className="h-[22px] w-[22px]" strokeWidth={1.5} />
                  </span>
                  <span className="font-mono text-[12px] tabular-nums text-text-subtle">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-10 font-display text-[24px] font-medium leading-tight tracking-[-0.02em] text-text-heading">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-text-muted">{p.text}</p>
              </motion.li>
            );
          })}
        </ul>
      </PageBlock>

      {/* Founders */}
      <PageBlock>
        <Eyebrow>The founders</Eyebrow>
        <RevealTitle text="The people *accountable.*" className={`mt-6 ${titleCls}`} />
        <div className="mt-14 grid gap-8 sm:grid-cols-2 md:mt-20 lg:max-w-[1000px]">
          {founders.map((f, i) => (
            <motion.div key={f.name} {...reveal} transition={{ ...reveal.transition, delay: i * 0.1 }} className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface ring-1 ring-border transition-[box-shadow] duration-500 group-hover:shadow-[0_30px_60px_-20px_rgba(47,102,240,0.45)] group-hover:ring-border-strong">
                <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.05]">
                  <img
                    src={f.image}
                    alt={`Portrait of ${f.name}`}
                    width="500"
                    height="625"
                    loading="lazy"
                    style={{ transform: f.transform, objectPosition: "center top" }}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-[26px] font-medium leading-tight tracking-[-0.02em] text-text-heading md:text-[30px]">{f.name}</h3>
                  <p className="mt-1 text-sm text-text-muted">{f.role}</p>
                </div>
                <ProfileLinks name={f.name} links={f.links} />
              </div>
            </motion.div>
          ))}
        </div>
      </PageBlock>

      {/* Track record */}
      <PageBlock>
        <dl className="grid grid-cols-3 gap-6">
          {stats.map((s) => (
            <motion.div key={s.label} {...reveal} className="flex flex-col-reverse border-t border-border-strong pt-6">
              <dt className="mt-2 text-[13px] text-text-subtle md:text-sm">{s.label}</dt>
              <dd className="font-display text-[44px] font-medium leading-none tracking-[-0.03em] text-text-heading tabular-nums md:text-[72px]">
                <CountUp value={s.value} />
              </dd>
            </motion.div>
          ))}
        </dl>
      </PageBlock>
    </PageShell>
  );
}
