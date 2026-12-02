import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { openZee } from "./Zee";
import { trackGAEvent } from "../../lib/analytics";

/*
 * Animated Zee mascot for the hero.
 * Layers come from the Zee character sheet (public/zee-hero-body.webp and zee-hero-hand.webp).
 * Positions below are in the layer image's own pixels (610 x 920).
 */
const W = 610;
const H = 920;
const HAND = { left: 80, top: 374, width: 146, height: 132, pivotX: 72, pivotY: 128 };
const ANTENNA = { x: 420, y: 134 };
const EYES = [
  { x: 332, y: 309 },
  { x: 464, y: 340 },
];

const MESSAGES = ["Hi, I'm Zee!", "Got an idea? Let's build it.", "Ask me anything."];

const px = (v: number, total: number) => `${(v / total) * 100}%`;

export default function ZeeHero() {
  const reduce = useReducedMotion();
  const [msg, setMsg] = useState(0);

  // Speech bubble cycles through a few short lines.
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setMsg((m) => (m + 1) % MESSAGES.length), 3600);
    return () => clearInterval(id);
  }, [reduce]);

  // Gentle tilt towards the pointer.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 16 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 16 });

  const float = reduce ? {} : { animate: { y: [0, -14, 0] }, transition: { duration: 4.2, repeat: Infinity, ease: "easeInOut" as const } };
  const wave = reduce
    ? {}
    : {
        animate: { rotate: [0, 20, -6, 20, -6, 14, 0, 0] },
        transition: { duration: 3.2, times: [0, 0.12, 0.24, 0.36, 0.48, 0.6, 0.72, 1], repeat: Infinity, repeatDelay: 1.6, ease: "easeInOut" as const },
      };

  return (
    <div
      className="relative mx-auto w-full max-w-[280px] sm:max-w-[340px] lg:mr-0 lg:max-w-[400px] xl:max-w-[440px]"
      style={{ aspectRatio: `${W} / ${H}`, perspective: 900 }}
      onMouseMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      {/* soft blue light behind the robot */}
      <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[38%] h-[70%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2F66F0]/20 blur-3xl" />

      {/* floor shadow, shrinking as the robot rises */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[4%] left-1/2 h-[4%] w-[52%] -translate-x-1/2 rounded-[50%] bg-black/50 blur-md"
        {...(reduce ? {} : { animate: { scaleX: [1, 0.86, 1], opacity: [0.6, 0.4, 0.6] }, transition: { duration: 4.2, repeat: Infinity, ease: "easeInOut" } })}
      />

      <motion.div className="absolute inset-0" style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
        <motion.button
          type="button"
          onClick={() => {
            trackGAEvent("zee_open", { button_text: "Hero robot" });
            openZee();
          }}
          aria-label="Chat with Zee, our AI assistant"
          className="absolute inset-0 cursor-pointer rounded-[40px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          {...float}
        >
          <img
            src="/zee-hero-body.webp"
            alt=""
            width={W}
            height={H}
            fetchPriority="high"
            draggable={false}
            className="pointer-events-none absolute inset-0 h-full w-full select-none"
          />

          {/* waving hand */}
          <motion.img
            src="/zee-hero-hand.webp"
            alt=""
            draggable={false}
            className="pointer-events-none absolute select-none"
            style={{
              left: px(HAND.left, W),
              top: px(HAND.top, H),
              width: px(HAND.width, W),
              transformOrigin: `${(HAND.pivotX / HAND.width) * 100}% ${(HAND.pivotY / HAND.height) * 100}%`,
            }}
            {...wave}
          />

          {/* antenna light */}
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute h-[7%] w-[7%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(143,179,255,0.9)_0%,rgba(47,102,240,0.35)_45%,transparent_70%)]"
            style={{ left: px(ANTENNA.x, W), top: px(ANTENNA.y, H) }}
            {...(reduce ? {} : { animate: { opacity: [0.35, 1, 0.35], scale: [0.85, 1.25, 0.85] }, transition: { duration: 2, repeat: Infinity, ease: "easeInOut" } })}
          />

          {/* eye glow */}
          {EYES.map((e, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="pointer-events-none absolute h-[6%] w-[16%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4A8BFF]/40 blur-md"
              style={{ left: px(e.x, W), top: px(e.y, H) }}
              {...(reduce ? {} : { animate: { opacity: [0.25, 0.75, 0.25] }, transition: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.15 } })}
            />
          ))}
        </motion.button>
      </motion.div>

      {/* speech bubble */}
      <div className="pointer-events-none absolute right-[-4%] top-[-6%] sm:right-[-10%] sm:top-[2%]">
        <AnimatePresence mode="wait">
          <motion.p
            key={msg}
            initial={reduce ? false : { opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="whitespace-nowrap rounded-2xl rounded-bl-md bg-primary px-4 py-2.5 text-[14px] font-medium text-on-primary shadow-[0_12px_30px_-10px_rgba(0,0,0,0.6)] sm:text-[15px]"
          >
            {MESSAGES[msg]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
