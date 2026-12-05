import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import Nav from "@/components/zeploy/Nav";
import { Hero, Work, Services, Industries, HowWeWork, Team, MorePages, Contact, Footer } from "@/components/zeploy/Home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Zeploy Tech | Software Studio for Web, Mobile & AI" },
      { name: "description", content: "Zeploy Tech builds websites, mobile apps, AI tools and cloud software for growing businesses, with one team from first idea to launch and beyond." },
      { property: "og:title", content: "Zeploy Tech | Software Studio for Web, Mobile & AI" },
      { property: "og:description", content: "Websites, mobile apps, AI and cloud, built by one team from start to finish." },
      { property: "og:url", content: "https://www.zeploy.tech/" },
      { name: "twitter:title", content: "Zeploy Tech | Software Studio for Web, Mobile & AI" },
      { name: "twitter:description", content: "Websites, mobile apps, AI and cloud, built by one team from start to finish." },
    ],
    links: [{ rel: "canonical", href: "https://www.zeploy.tech/" }],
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
