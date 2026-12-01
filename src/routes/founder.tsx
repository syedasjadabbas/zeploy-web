import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PageBlock, PageShell } from "@/components/zeploy/Page";
import { reveal } from "@/components/zeploy/Home";
import { trackGAEvent } from "@/lib/analytics";
import imgAsjad from "@/assets/images/asjad.webp";
import imgAsad from "@/assets/images/asad.webp";

const founders = [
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

function FounderPage() {
  return (
    <PageShell eyebrow="A word from the founder" title="Why we *build.*">
      <PageBlock>
        <motion.blockquote {...reveal} className="max-w-[1100px]">
          <p className="font-display text-[32px] font-medium leading-[1.2] tracking-[-0.02em] text-text-heading md:text-[46px] lg:text-[54px]">
            “At Zeploy, our goal is simple: build software that solves real business problems. We focus on scalable systems, modern technology, and long-term value for
            every client we work with.”
          </p>
        </motion.blockquote>

        <div className="mt-20 grid max-w-[900px] gap-10 sm:grid-cols-2">
          {founders.map((f) => (
            <motion.div key={f.name} {...reveal} className="flex items-center gap-5">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-surface">
                <img
                  src={f.image}
                  alt={`Portrait of ${f.name}`}
                  width="96"
                  height="96"
                  loading="lazy"
                  style={{ transform: f.transform, objectPosition: "center top" }}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="font-display text-[22px] font-medium tracking-[-0.02em] text-text-heading">{f.name}</p>
                <p className="mt-1 text-sm text-text-muted">{f.role}</p>
                <div className="mt-1 flex gap-4">
                  {f.links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackGAEvent(l.label === "LinkedIn" ? "linkedin_click" : "contact_click", { button_text: `${f.name} ${l.label}` })}
                      className="inline-flex min-h-[44px] items-center gap-1 text-sm text-text-subtle hover:text-text-heading"
                    >
                      {l.label} <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </PageBlock>
    </PageShell>
  );
}
