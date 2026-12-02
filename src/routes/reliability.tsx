import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageBlock, PageShell } from "@/components/zeploy/Page";
import { Eyebrow, RevealTitle, reveal, titleCls } from "@/components/zeploy/Home";

const figures = [
  { value: "99.7%", label: "Deployment success" },
  { value: "4.9/5", label: "Client satisfaction" },
  { value: "< 2h", label: "Response time" },
  { value: "99.99%", label: "Uptime, last 90 days" },
];

const process = [
  { k: "Discovery", d: "Define scope, constraints and the success metric we engineer toward." },
  { k: "Architecture", d: "System design, data model and infrastructure decisions documented before code." },
  { k: "Development", d: "Two-week increments shipped to staging, with every pull request reviewed by a senior engineer." },
  { k: "Testing", d: "Automated, load and security tests built into the pipeline from the start." },
  { k: "Deployment", d: "Zero-downtime rollouts, blue/green or canary, with monitoring live from day one." },
  { k: "Growth support", d: "Ongoing optimisation, scaling and roadmap delivery after launch." },
];

const principles = [
  { title: "Senior engineers only", desc: "Every line is shipped by engineers with production experience." },
  { title: "Full code ownership", desc: "You own the repository, the infrastructure and the IP from day one." },
  { title: "Scalable architecture", desc: "Designed for the system you will have in two years, not just the demo." },
  { title: "Direct communication", desc: "A direct channel with the engineers writing your code." },
  { title: "AI expertise", desc: "Hands-on experience with LLMs, retrieval, agents and ML systems in production." },
  { title: "Long-term support", desc: "We stay after launch for monitoring, scaling and new features." },
];

export const Route = createFileRoute("/reliability")({
  head: () => ({
    meta: [
      { title: "Reliability | Zeploy Tech" },
      { name: "description", content: "How Zeploy Tech builds, tests, deploys and supports software that stays up." },
      { property: "og:title", content: "Reliability | Zeploy Tech" },
      { property: "og:url", content: "https://www.zeploy.tech/reliability" },
    ],
    links: [{ rel: "canonical", href: "https://www.zeploy.tech/reliability" }],
  }),
  component: ReliabilityPage,
});

function ReliabilityPage() {
  return (
    <PageShell eyebrow="Reliability" title="Software that *stays up.*" intro="How we build, test, ship and support every system we deliver.">
      <PageBlock>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
          {figures.map((f, i) => (
            <motion.div key={f.label} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }} className="flex flex-col-reverse border-t border-border-strong pt-6">
              <dt className="mt-3 text-sm text-text-subtle">{f.label}</dt>
              <dd className="font-display text-[clamp(36px,4.6vw,64px)] font-medium leading-none tracking-[-0.03em] text-text-heading tabular-nums">{f.value}</dd>
            </motion.div>
          ))}
        </dl>
      </PageBlock>

      <PageBlock>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <div className="lg:sticky lg:top-32">
              <Eyebrow>Process</Eyebrow>
              <RevealTitle text="From discovery to *deployment.*" className={`mt-6 ${titleCls}`} />
            </div>
          </div>
          <ol className="border-t border-border">
            {process.map((p, i) => (
              <motion.li key={p.k} {...reveal} className="grid grid-cols-[44px_minmax(0,1fr)] gap-x-4 border-b border-border py-8">
                <span className="pt-2 font-mono text-[13px] text-text-subtle">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-[28px] font-medium tracking-[-0.02em] text-text-heading md:text-[34px]">{p.k}</h3>
                  <p className="mt-2 max-w-[520px] text-base leading-relaxed text-text-muted">{p.d}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </PageBlock>

      <PageBlock>
        <Eyebrow>Principles</Eyebrow>
        <RevealTitle text="How we *work.*" className={`mt-6 ${titleCls}`} />
        <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <motion.div key={p.title} {...reveal} transition={{ ...reveal.transition, delay: (i % 3) * 0.08 }} className="border-t border-border pt-6">
              <h3 className="font-display text-[24px] font-medium tracking-[-0.02em] text-text-heading">{p.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-text-muted">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </PageBlock>
    </PageShell>
  );
}
