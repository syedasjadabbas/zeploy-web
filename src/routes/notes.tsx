import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageBlock, PageShell } from "@/components/zeploy/Page";
import { reveal } from "@/components/zeploy/Home";

// TODO(content): these notes are planned topics, not published articles yet.
// When an article is written, add its body and give it its own page.
const notes = [
  {
    category: "Architecture",
    title: "Why we moved from microservices to a modular monolith",
    description: "When splitting a system into services helps, when it slows a team down, and how we decide.",
  },
  {
    category: "AI systems",
    title: "Scaling LLM inference in production",
    description: "Managing latency, token streaming and cost when large language models serve real users.",
  },
  {
    category: "Performance",
    title: "Designing for uptime with multi-region edge networks",
    description: "How we approach failover, caching and graceful degradation across regions.",
  },
];

export const Route = createFileRoute("/notes")({
  head: () => ({
    meta: [
      { title: "Engineering Notes | Zeploy Tech" },
      { name: "description", content: "Notes from the Zeploy Tech team on architecture, AI systems and performance." },
      { property: "og:title", content: "Engineering Notes | Zeploy Tech" },
      { property: "og:url", content: "https://www.zeploy.tech/notes" },
    ],
    links: [{ rel: "canonical", href: "https://www.zeploy.tech/notes" }],
  }),
  component: NotesPage,
});

function NotesPage() {
  return (
    <PageShell
      eyebrow="Engineering notes"
      title="What we are *learning.*"
      intro="Short write-ups from the team on how we design, build and run software. The first notes are on the way."
    >
      <PageBlock>
        <ul className="border-t border-border">
          {notes.map((n) => (
            <motion.li
              key={n.title}
              {...reveal}
              className="grid gap-x-10 gap-y-3 border-b border-border py-9 md:grid-cols-[200px_minmax(0,1fr)_140px] md:items-baseline"
            >
              <p className="text-[13px] uppercase tracking-[0.16em] text-text-subtle">{n.category}</p>
              <div>
                <h2 className="font-display text-[28px] font-medium leading-tight tracking-[-0.02em] text-text-heading md:text-[36px]">{n.title}</h2>
                <p className="mt-3 max-w-[640px] text-base leading-relaxed text-text-muted">{n.description}</p>
              </div>
              <p className="text-sm text-text-subtle md:text-right">Coming soon</p>
            </motion.li>
          ))}
        </ul>
      </PageBlock>
    </PageShell>
  );
}
