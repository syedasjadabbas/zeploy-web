import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import Nav from "@/components/zeploy/Nav";
import { Hero, Work, Services, Industries, HowWeWork, Team, MorePages, Contact, Footer } from "@/components/zeploy/Home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Zeploy Tech | Software Engineering Studio" },
      {
        name: "description",
        content:
          "Zeploy Tech is a software engineering studio building web platforms, mobile apps, SaaS products, AI systems and cloud infrastructure for growing businesses.",
      },
      { property: "og:title", content: "Zeploy Tech | Software Engineering Studio" },
      {
        property: "og:description",
        content: "Web platforms, mobile apps and AI systems, engineered to last.",
      },
      { property: "og:url", content: "https://www.zeploy.tech" },
    ],
    links: [{ rel: "canonical", href: "https://www.zeploy.tech" }],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const id = window.location.hash.slice(1);
    if (!id) {
      window.scrollTo(0, 0);
      return;
    }
    // Arriving from another page with /#section: jump there, then correct once images settle.
    const go = () => {
      const el = document.getElementById(id);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76 });
    };
    const timers = [setTimeout(go, 60), setTimeout(go, 700), setTimeout(go, 1500)];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <main className="relative min-h-screen bg-bg text-text">
      <Nav />
      <Hero />
      <Work />
      <Services />
      <Industries />
      <HowWeWork />
      <Team />
      <MorePages />
      <Contact />
      <Footer />
    </main>
  );
}
