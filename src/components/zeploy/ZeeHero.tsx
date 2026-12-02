import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { BrainCircuit, Cloud, Code2, Smartphone } from "lucide-react";
import { openZee } from "./Zee";
import { trackGAEvent } from "../../lib/analytics";

/*
 * Animated Zee mascot for the hero.
 * Layers come from the Zee character sheet (public/zee-hero-body.webp and zee-hero-hand.webp).
 * Positions below are in the layer image's own pixels (610 x 920).
 * Rings, platform and icons share the robot's 3D space, so tilting moves them
 * in front of and behind it.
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

// Floating icons around the robot: position (% of the box), depth towards the viewer, bob delay
const ICONS = [
  { Icon: Code2, left: "0%", top: "20%", z: 90, delay: 0 },
  { Icon: Cloud, left: "84%", top: "28%", z: 60, delay: 0.8 },
  { Icon: BrainCircuit, left: "-6%", top: "56%", z: 40, delay: 1.6 },
  { Icon: Smartphone, left: "88%", top: "62%", z: 110, delay: 2.4 },
];

const SPARKLES = [
  { left: "14%", top: "9%", size: 10, delay: 0 },
  { left: "76%", top: "12%", size: 8, delay: 1.1 },
  { left: "96%", top: "45%", size: 7, delay: 2.2 },
  { left: "6%", top: "76%", size: 9, delay: 0.6 },
  { left: "72%", top: "86%", size: 6, delay: 1.7 },
];

const px = (v: number, total: number) => `${(v / total) * 100}%`;

function Sparkle({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0c.6 6.6 4.4 10.4 12 12-7.6 1.6-11.4 5.4-12 12-.6-6.6-4.4-10.4-12-12C7.6 10.4 11.4 6.6 12 0z" />
    </svg>
  );
}

/** A glowing ring lying in 3D space, with satellites travelling around it. */
function OrbitRing({
  size,
  top,
  tiltX,
  tiltY = 0,
  duration,
  reverse = false,
  dots,
  reduce,
  bright = false,
}: {
  size: string;
  top: string;
  tiltX: number;
  tiltY?: number;
  duration: number;
  reverse?: boolean;
  dots: number;
  reduce: boolean | null;
  bright?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 aspect-square"
      style={{ width: size, top, transform: `translate(-50%, -50%) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`, transformStyle: "preserve-3d" }}
    >
      <motion.div
        className={`absolute inset-0 rounded-full border transition-[border-color,box-shadow] duration-500 ${bright ? "border-[#8FB3FF]/90 shadow-[0_0_40px_rgba(91,140,255,0.8),inset_0_0_32px_rgba(91,140,255,0.45)]" : "border-[#5B8CFF]/55 shadow-[0_0_24px_rgba(47,102,240,0.45),inset_0_0_24px_rgba(47,102,240,0.25)]"}`}
        {...(reduce ? {} : { animate: { rotate: reverse ? -360 : 360 }, transition: { duration, repeat: Infinity, ease: "linear" } })}
      >
        {Array.from({ length: dots }).map((_, i) => (
          <span key={i} className="absolute inset-0" style={{ transform: `rotate(${(360 / dots) * i}deg)` }}>
            <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#DCE6FF] shadow-[0_0_16px_5px_rgba(91,140,255,0.9)]" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function ZeeHero() {
  const reduce = useReducedMotion();
  const [msg, setMsg] = useState(0);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setMsg((m) => (m + 1) % MESSAGES.length), 3600);
    return () => clearInterval(id);
  }, [reduce]);

  // Tilt towards the pointer; rings, platform and icons move with it in 3D.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 90, damping: 15 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 90, damping: 15 });

  const float = reduce ? {} : { animate: { y: [0, -16, 0] }, transition: { duration: 4.2, repeat: Infinity, ease: "easeInOut" as const } };
  // Waves now and then; waves eagerly while hovered.
  const wave = reduce
    ? {}
    : hover
      ? { animate: { rotate: [0, 24, -8, 24, -8, 0] }, transition: { duration: 1.4, repeat: Infinity, ease: "easeInOut" as const } }
      : {
          animate: { rotate: [0, 20, -6, 20, -6, 14, 0, 0] },
          transition: { duration: 3.2, times: [0, 0.12, 0.24, 0.36, 0.48, 0.6, 0.72, 1], repeat: Infinity, repeatDelay: 1.6, ease: "easeInOut" as const },
        };

  return (
    <motion.div
      className="relative mx-auto w-full max-w-[260px] sm:max-w-[320px] lg:max-w-[380px] xl:max-w-[420px] desk:max-w-[440px]"
      style={{ aspectRatio: `${W} / ${H}`, perspective: 1100 }}
      initial={reduce ? false : { opacity: 0, y: 40, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 70, damping: 14, delay: 0.3 }}
      onMouseMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseEnter={() => !reduce && setHover(true)}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
        setHover(false);
      }}
    >
      {/* aura: slow-turning light behind everything */}
      <motion.span
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-[42%] h-[95%] w-[150%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-opacity duration-700 ${hover ? "opacity-100" : "opacity-60"} [background:conic-gradient(from_0deg,rgba(47,102,240,0.35),transparent_30%,rgba(143,179,255,0.25)_55%,transparent_75%,rgba(47,102,240,0.35))]`}
        {...(reduce ? {} : { animate: { rotate: 360 }, transition: { duration: 24, repeat: Infinity, ease: "linear" } })}
      />

      <motion.div className="absolute inset-0" style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
        {/* holographic platform with pulses */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[93%] aspect-square w-[80%] transition-[filter] duration-500"
          style={{ transform: "translate(-50%, -50%) rotateX(78deg)", filter: hover ? "brightness(1.6) saturate(1.2)" : "none" }}
        >
          <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(47,102,240,0.55)_0%,rgba(47,102,240,0.18)_45%,transparent_70%)]" />
          <span className="absolute inset-[12%] rounded-full border-2 border-[#5B8CFF]/70 shadow-[0_0_30px_rgba(47,102,240,0.8)]" />
          {!reduce &&
            [0, 1.3].map((d) => (
              <motion.span
                key={d}
                className="absolute inset-[12%] rounded-full border border-[#8FB3FF]/70"
                animate={{ scale: [1, 1.7], opacity: [0.8, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut", delay: d }}
              />
            ))}
        </div>

        {/* orbit rings crossing the robot in 3D */}
        <OrbitRing size="130%" top="55%" tiltX={74} tiltY={-8} duration={16} dots={2} reduce={reduce} bright={hover} />
        <OrbitRing size="104%" top="38%" tiltX={68} tiltY={24} duration={11} reverse dots={1} reduce={reduce} bright={hover} />

        {/* the robot */}
        <motion.div
          className="absolute inset-0"
          style={{ z: 20, transformStyle: "preserve-3d" }}
          animate={{ scale: hover ? 1.05 : 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
        >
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
            <motion.img
              key={hover ? "wave-fast" : "wave-idle"}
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
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute h-[7%] w-[7%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(143,179,255,0.9)_0%,rgba(47,102,240,0.35)_45%,transparent_70%)]"
              style={{ left: px(ANTENNA.x, W), top: px(ANTENNA.y, H) }}
              {...(reduce ? {} : { animate: { opacity: [0.35, 1, 0.35], scale: [0.85, 1.3, 0.85] }, transition: { duration: 2, repeat: Infinity, ease: "easeInOut" } })}
            />
            {EYES.map((e, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                className="pointer-events-none absolute h-[6%] w-[16%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4A8BFF]/40 blur-md"
                style={{ left: px(e.x, W), top: px(e.y, H) }}
                {...(reduce ? {} : { animate: { opacity: hover ? [0.7, 1, 0.7] : [0.25, 0.8, 0.25] }, transition: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.15 } })}
              />
            ))}
          </motion.button>
        </motion.div>

        {/* floating icons at different depths */}
        {ICONS.map(({ Icon, left, top, z, delay }) => (
          <div key={left + top} aria-hidden="true" className="pointer-events-none absolute" style={{ left, top, transform: `translateZ(${z}px)` }}>
            <motion.div
              className="relative h-12 w-12"
              {...(reduce ? {} : { animate: { y: [0, -10, 0], rotate: [0, 6, 0] }, transition: { duration: 5, repeat: Infinity, ease: "easeInOut", delay } })}
            >
              <span
                className={`absolute inset-0 flex items-center justify-center transition-[color,transform] duration-500 ${hover ? "scale-125 text-white" : "text-[#BBD0FF]"}`}
              >
                <span className="absolute inset-0 rounded-full bg-[#2F66F0]/35 blur-xl" />
                <Icon className="relative h-7 w-7 drop-shadow-[0_0_10px_rgba(91,140,255,0.9)]" strokeWidth={1.6} />
              </span>
            </motion.div>
          </div>
        ))}

        {/* twinkling sparkles */}
        {SPARKLES.map((s) => (
          <div key={s.left + s.top} aria-hidden="true" className="pointer-events-none absolute text-[#DCE6FF]" style={{ left: s.left, top: s.top, transform: "translateZ(50px)" }}>
            <motion.span
              className="block"
              {...(reduce ? {} : { animate: { opacity: [0, 1, 0], scale: [0.4, 1.2, 0.4], rotate: [0, 90, 180] }, transition: { duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: s.delay } })}
            >
              <Sparkle size={s.size * 2} />
            </motion.span>
          </div>
        ))}
      </motion.div>

      {/* rising light particles */}
      {!reduce &&
        Array.from({ length: 10 }).map((_, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[8%] h-1 w-1 rounded-full bg-[#8FB3FF] shadow-[0_0_8px_2px_rgba(91,140,255,0.8)]"
            style={{ left: `${12 + ((i * 37) % 76)}%` }}
            animate={{ y: [0, -260 - (i % 4) * 60], opacity: [0, 1, 0] }}
            transition={{ duration: 4 + (i % 3), repeat: Infinity, ease: "easeOut", delay: i * 0.55 }}
          />
        ))}

      {/* speech bubble */}
      <div className="pointer-events-none absolute right-[-4%] top-[-6%] z-10 sm:right-[-12%] sm:top-[0%] desk:right-[-12%] desk:top-[0%]">
        <AnimatePresence mode="wait">
          <motion.p
            key={hover ? "hover" : msg}
            initial={reduce ? false : { opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="whitespace-nowrap rounded-2xl rounded-bl-md bg-primary px-4 py-2.5 text-[14px] font-medium text-on-primary shadow-[0_12px_30px_-10px_rgba(0,0,0,0.6)] sm:text-[15px]"
          >
            {hover ? "Click me to chat!" : MESSAGES[msg]}
          </motion.p>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
