import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Code2, Gauge, Handshake, Layers, LifeBuoy, ShieldCheck } from "lucide-react";
import { PageBlock, PageShell } from "@/components/zeploy/Page";
import { CountUp, Eyebrow, RevealTitle, reveal, titleCls } from "@/components/zeploy/Home";

// Figures confirmed by Zeploy Tech; each has a plain-language explanation.
const figures = [
  { value: "99.7%", label: "Deployment success", plain: "Almost every update we release goes live without a problem." },
  { value: "4.9/5", label: "Client satisfaction", plain: "How clients rate working with us." },
  { value: "< 2h", label: "Response time", plain: "How quickly we reply when something needs attention." },
  { value: "99.99%", label: "Uptime, last 90 days", plain: "How much of the time the systems we run stayed online." },
];

const process = [
  { k: "Discovery", d: "We agree on what to build, what matters most and how we will know it works." },
  { k: "Architecture", d: "We plan the structure first, so the product stays fast and easy to grow later." },
  { k: "Development", d: "We build in two-week rounds, and a senior engineer checks every change." },
  { k: "Testing", d: "Automatic checks for bugs, heavy traffic and security run on every change." },
  { k: "Deployment", d: "Updates go live without taking your product offline, and we watch it from the first minute." },
  { k: "Growth support", d: "After launch we keep improving, scaling and adding what you need next." },
];

const principles = [
  { icon: ShieldCheck, title: "Senior engineers only", desc: "Every line is shipped by engineers with production experience." },
  { icon: Code2, title: "You own the code", desc: "The code, the hosting and the product are yours from day one." },
  { icon: Layers, title: "Built to grow", desc: "Designed for the business you will have in two years, not just the demo." },
  { icon: Handshake, title: "Direct contact", desc: "You talk to the engineers building your product, not a chain of managers." },
  { icon: Gauge, title: "AI know-how", desc: "Hands-on experience running AI features for real users." },
  { icon: LifeBuoy, title: "We stay after launch", desc: "Monitoring, fixes and new features once your product is live." },
];

export const Route = createFileRoute("/reliability")({
  head: () => ({
    meta: [
      { title: "Reliability | Zeploy Tech" },
      { name: "description", content: "How Zeploy Tech builds, tests, releases and supports software that stays up." },
      { property: "og:title", content: "Reliability | Zeploy Tech" },
      { property: "og:url", content: "https://www.zeploy.tech/reliability" },
    ],
    links: [{ rel: "canonical", href: "https://www.zeploy.tech/reliability" }],
  }),
  component: ReliabilityPage,
});

function ProcessTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <ol ref={ref} className="relative pl-12 md:pl-16">
      <span aria-hidden="true" className="absolute bottom-3 left-[15px] top-3 w-px bg-border md:left-[19px]" />
      <motion.span aria-hidden="true" style={{ scaleY }} className="absolute bottom-3 left-[15px] top-3 w-px origin-top bg-text-heading md:left-[19px]" />
      {process.map((p, i) => (
        <motion.li key={p.k} {...reveal} className="relative pb-12 last:pb-0 md:pb-14">
          <span
            aria-hidden="true"
            className="absolute -left-12 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-text-heading bg-bg font-mono text-[11px] text-text-heading md:-left-16 md:h-10 md:w-10 md:text-[12px]"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="font-display text-[22px] font-medium leading-tight tracking-[-0.02em] text-text-heading md:text-[28px]">{p.k}</h3>
          <p className="mt-2 max-w-[560px] text-base leading-relaxed text-text-muted md:text-[16px]">{p.d}</p>
        </motion.li>
      ))}
    </ol>
  );
}

function ReliabilityPage() {
  return (
    <PageShell
      eyebrow="Reliability"
      title="Software that *stays up.*"
      intro="How we make sure what we build works on day one, and keeps working long after launch."
    >
      {/* The numbers */}
      <PageBlock>
        <ul className="grid gap-x-10 gap-y-14 sm:grid-cols-2 xl:grid-cols-4">
          {figures.map((f, i) => (
            <motion.li key={f.label} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }} className="border-t border-border-strong pt-7">
              <p className="font-display text-[clamp(38px,4.1vw,58px)] font-medium leading-none tracking-[-0.04em] text-text-heading tabular-nums">
                <CountUp value={f.value} />
              </p>
              <h3 className="mt-5 text-[15px] font-medium text-text-heading">{f.label}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-text-muted">{f.plain}</p>
            </motion.li>
          ))}
        </ul>
      </PageBlock>

      {/* How we ship safely */}
      <PageBlock>
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20">
          <div>
            <div className="lg:sticky lg:top-32">
              <Eyebrow>Process</Eyebrow>
              <RevealTitle text="Six steps from idea to *live.*" className={`mt-6 ${titleCls}`} />
              <motion.p {...reveal} className="mt-8 max-w-[400px] text-base leading-relaxed text-text-muted">
                Every project follows the same careful path. Each step has a clear goal, so problems are caught early instead of after launch.
              </motion.p>
            </div>
          </div>
          <ProcessTimeline />
        </div>
      </PageBlock>

      {/* What we hold ourselves to */}
      <PageBlock>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-20">
          <div>
            <Eyebrow>Principles</Eyebrow>
            <RevealTitle text="How we *work.*" className={`mt-6 ${titleCls}`} />
          </div>
          <motion.p {...reveal} className="max-w-[440px] text-base leading-relaxed text-text-muted lg:justify-self-end">
            The habits behind the numbers above, on every project, big or small.
          </motion.p>
        </div>
        <ul className="mt-14 grid gap-x-12 gap-y-14 sm:grid-cols-2 md:mt-20 xl:grid-cols-3">
          {principles.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.li
                key={p.title}
                {...reveal}
                transition={{ ...reveal.transition, delay: (i % 3) * 0.08 }}
                className="group border-t border-border-strong pt-7"
              >
                <div className="flex items-start justify-between">
                  <Icon className="h-7 w-7 text-text-heading transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.4} />
                  <span className="font-mono text-[12px] tabular-nums text-text-subtle">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-8 font-display text-[21px] font-medium leading-tight tracking-[-0.02em] text-text-heading md:text-[22px]">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-text-muted">{p.desc}</p>
              </motion.li>
            );
          })}
        </ul>
      </PageBlock>
    </PageShell>
  );
}
