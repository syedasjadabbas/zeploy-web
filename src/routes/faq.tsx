import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { PageBlock, PageShell } from "@/components/zeploy/Page";

const faqs = [
  {
    q: "How long does a typical project take?",
    a: "Project timelines vary based on complexity. A standard MVP typically takes 6 to 10 weeks, while large-scale enterprise systems can take 3 to 6 months. We provide a detailed timeline during the discovery phase.",
  },
  {
    q: "Do you build both websites and mobile apps?",
    a: "Yes. We build full-stack web applications and cross-platform mobile apps using modern frameworks like React, Next.js and React Native, so your product performs well on every device.",
  },
  {
    q: "Do you provide maintenance after launch?",
    a: "Yes. We offer long-term support, scaling and monitoring retainers so your system keeps running well and adapts as your user base grows.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes. We work with clients across North America, Europe and Asia, and adapt to different time zones for smooth communication.",
  },
  {
    q: "What technologies do you specialise in?",
    a: "Our core stack includes React, Next.js, Node.js, Python, FastAPI and Go. We also deploy AI models, LLMs and scalable cloud infrastructure on AWS and GCP.",
  },
  {
    q: "How do I get started with Zeploy?",
    a: "Fill out the project enquiry form below or send us a WhatsApp message. We will schedule a free technical consultation to discuss your requirements and propose an approach.",
  },
];

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ | Zeploy Tech" },
      { name: "description", content: "Answers to common questions about working with Zeploy Tech: timelines, technologies, support after launch and how to get started." },
      { property: "og:title", content: "FAQ | Zeploy Tech" },
      { property: "og:url", content: "https://www.zeploy.tech/faq" },
    ],
    links: [{ rel: "canonical", href: "https://www.zeploy.tech/faq" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <PageShell eyebrow="FAQ" title="Questions, *answered.*" intro="What clients usually ask us before we start working together.">
      <PageBlock>
        <div className="max-w-[1000px] border-t border-border">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-border">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-8 py-7 text-left"
                >
                  <span className="font-display text-[24px] font-medium leading-snug tracking-[-0.02em] text-text-heading md:text-[30px]">{f.q}</span>
                  {isOpen ? <Minus className="mt-2 h-5 w-5 shrink-0 text-text-subtle" /> : <Plus className="mt-2 h-5 w-5 shrink-0 text-text-subtle" />}
                </button>
                {isOpen && <p className="max-w-[760px] pb-8 text-base leading-relaxed text-text-muted md:text-lg">{f.a}</p>}
              </div>
            );
          })}
        </div>
      </PageBlock>
    </PageShell>
  );
}
