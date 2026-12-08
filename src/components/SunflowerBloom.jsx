import React, { useEffect, useRef, useState } from "react";

const FLOWERS = [
  { x: 205, y: 390, r: 52, n: 23, a: -9, endX: 185, endY: 735, seed: 1 },
  { x: 330, y: 355, r: 62, n: 25, a: 3, endX: 352, endY: 750, seed: 2 },
  { x: 270, y: 470, r: 47, n: 22, a: 5, endX: 270, endY: 780, seed: 3 },
  { x: 385, y: 480, r: 43, n: 21, a: -7, endX: 390, endY: 755, seed: 4 },
  { x: 155, y: 490, r: 39, n: 20, a: 8, endX: 145, endY: 740, seed: 5 },
];

const FLOATING_MOTES = [
  { left: "24%", top: "58%", size: 7, dur: "4.2s", delay: "0.4s" },
  { left: "72%", top: "52%", size: 9, dur: "4.8s", delay: "1.1s" },
  { left: "36%", top: "36%", size: 6, dur: "3.9s", delay: "1.8s" },
  { left: "64%", top: "66%", size: 8, dur: "5.1s", delay: "0.9s" },
  { left: "49%", top: "28%", size: 7, dur: "4.4s", delay: "2.2s" },
  { left: "30%", top: "70%", size: 6, dur: "4.6s", delay: "1.5s" },
];

export default function SunflowerBloom({
  titleFont,
  bodyFont,
  caption = "Blooming just for you...",
  onComplete,
}) {
  const flowersGroupRef = useRef(null);
  const [isBloomed, setIsBloomed] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const triggerExit = () => {
    if (isExiting) return;
    setIsExiting(true);
    setTimeout(() => {
      onComplete?.();
    }, 650);
  };

  useEffect(() => {
    const NS = "http://www.w3.org/2000/svg";
    const root = flowersGroupRef.current;
    if (!root) return;

    root.innerHTML = "";
    const sequence = [];
    const timeouts = [];

    const make = (tag, attrs = {}, parent = root) => {
      const el = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) {
        el.setAttribute(k, v);
      }
      parent.appendChild(el);
      return el;
    };

    const addPaintLine = (d, color, width, group, delay = 0) => {
      const p = make(
        "path",
        { d, stroke: color, "stroke-width": width, class: "drawline" },
        group
      );
      sequence.push({ el: p, delay, kind: "line" });
      return p;
    };

    const addFill = (el, delay) => {
      el.classList.add("petalfill");
      sequence.push({ el, delay, kind: "fill" });
      return el;
    };

    const leafPath = (x, y, dx, dy, s, group, delay) => {
      const p = make(
        "path",
        {
          d: `M ${x} ${y} C ${x + dx * 0.22 - s * 12} ${y + dy * 0.18 - s * 15}, ${
            x + dx * 0.68 - s * 17
          } ${y + dy * 0.76 - s * 8}, ${x + dx} ${y + dy} C ${x + dx * 0.55} ${
            y + dy * 0.98 + s * 13
          }, ${x + dx * 0.18} ${y + dy * 0.45 + s * 13}, ${x} ${y} Z`,
          fill: "url(#sf-leaf)",
          stroke: "#293d1a",
          "stroke-width": 1.7,
        },
        group
      );
      addFill(p, delay);
      addPaintLine(
        `M ${x + 2} ${y + 2} Q ${x + dx * 0.46} ${y + dy * 0.53} ${x + dx} ${y + dy}`,
        "#b5b75d",
        1.3,
        group,
        delay + 60
      );

      const h = make(
        "path",
        {
          d: `M ${x + 5} ${y + 3} Q ${x + dx * 0.3} ${y + dy * 0.35} ${
            x + dx * 0.55
          } ${y + dy * 0.57}`,
          fill: "none",
          stroke: "#c4c66a",
          "stroke-width": 2.2,
          opacity: 0.5,
          class: "petalfill",
        },
        group
      );
      sequence.push({ el: h, delay: delay + 90, kind: "fill" });
    };

    const buildFlower = (f, index) => {
      const g = make("g", { "data-flower": index });
      const baseDelay = index * 650;

      // Stem
      const sx = f.x + (f.endX - f.x) * 0.3;
      const stemD = `M ${f.endX} ${f.endY} C ${f.endX - 12} ${f.endY - 90}, ${
        sx + 18
      } ${f.y + 150}, ${f.x} ${f.y + f.r * 0.55}`;
      const stem = make(
        "path",
        {
          d: stemD,
          fill: "none",
          stroke: "url(#sf-stem)",
          "stroke-width": 8,
          "stroke-linecap": "round",
          class: "petalfill",
        },
        g
      );
      sequence.push({ el: stem, delay: baseDelay + 80, kind: "fill" });
      addPaintLine(stemD, "#82934a", 2.2, g, baseDelay + 80);

      // Leaves synced to stem growth
      const leafY1 = f.endY - 110;
      const leafY2 = f.endY - 190;
      leafPath(f.endX - 5, leafY1, -48, -40, index % 2 ? 1 : -1, g, baseDelay + 180);
      leafPath(f.endX + 2, leafY2, 45, -47, index % 2 ? -1 : 1, g, baseDelay + 240);

      // Green Sepals
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        const x1 = f.x + Math.cos(a) * f.r * 0.68;
        const y1 = f.y + Math.sin(a) * f.r * 0.68;
        const x2 = f.x + Math.cos(a) * f.r * 1.02;
        const y2 = f.y + Math.sin(a) * f.r * 1.02;
        const x3 = f.x + Math.cos(a + 0.22) * f.r * 0.72;
        const y3 = f.y + Math.sin(a + 0.22) * f.r * 0.72;
        const sep = make(
          "path",
          {
            d: `M${x1} ${y1} Q${x2} ${y2} ${x3} ${y3}Z`,
            fill: "url(#sf-leaf)",
            stroke: "#30421d",
            "stroke-width": 1.2,
          },
          g
        );
        addFill(sep, baseDelay + 300);
      }

      // Two Layers of Golden Petals
      for (let layer = 0; layer < 2; layer++) {
        const n = layer === 0 ? f.n : Math.floor(f.n * 0.72);
        const inner = layer === 0 ? f.r * 0.3 : f.r * 0.26;
        const len = layer === 0 ? f.r * 0.79 : f.r * 0.72;
        for (let i = 0; i < n; i++) {
          const angle = (i / n) * Math.PI * 2 + (f.a * Math.PI) / 180 + layer * 0.14;
          const w =
            (layer === 0 ? f.r * 0.17 : f.r * 0.13) *
            (0.82 + 0.18 * Math.sin(i * 2.1 + index));
          const x0 = Math.cos(angle) * inner;
          const y0 = Math.sin(angle) * inner;
          const ux = Math.cos(angle);
          const uy = Math.sin(angle);
          const px = -uy;
          const py = ux;
          const tipR = inner + len * (0.88 + 0.12 * Math.sin(i * 3.7 + index));
          const p1 = [f.x + ux * tipR + px * w * 0.08, f.y + uy * tipR + py * w * 0.08];
          const c1 = [
            f.x + ux * (inner + len * 0.25) + px * w,
            f.y + uy * (inner + len * 0.25) + py * w,
          ];
          const c2 = [
            f.x + ux * (inner + len * 0.73) + px * w * 0.62,
            f.y + uy * (inner + len * 0.73) + py * w * 0.62,
          ];
          const c3 = [
            f.x + ux * (inner + len * 0.73) - px * w * 0.62,
            f.y + uy * (inner + len * 0.73) - py * w * 0.62,
          ];
          const c4 = [
            f.x + ux * (inner + len * 0.25) - px * w,
            f.y + uy * (inner + len * 0.25) - py * w,
          ];
          const p0 = [f.x + x0, f.y + y0];
          const d = `M${p0[0]} ${p0[1]} C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${p1[0]} ${p1[1]} C${c3[0]} ${c3[1]} ${c4[0]} ${c4[1]} ${p0[0]} ${p0[1]}Z`;
          const path = make(
            "path",
            {
              d,
              fill: layer === 0 ? "url(#sf-petalA)" : "url(#sf-petalB)",
              stroke: layer === 0 ? "#bd7717" : "#d18a1b",
              "stroke-width": 0.9,
            },
            g
          );
          path.classList.add("petalfill");
          sequence.push({
            el: path,
            delay: baseDelay + 380 + layer * 220 + i * 28,
            kind: "fill",
          });

          const veinD = `M${f.x + ux * (inner + 3)} ${f.y + uy * (inner + 3)} Q${
            f.x + ux * (inner + len * 0.43) + px * w * 0.18
          } ${f.y + uy * (inner + len * 0.43) + py * w * 0.18} ${
            f.x + ux * (tipR * 0.91)
          } ${f.y + uy * (tipR * 0.91)}`;
          addPaintLine(
            veinD,
            i % 4 === 0 ? "#fff0a0" : "#e9a52a",
            0.85,
            g,
            baseDelay + 400 + layer * 220 + i * 28
          );
        }
      }

      // Center Disk & Fibonacci Seeds
      const rim = make(
        "circle",
        {
          cx: f.x,
          cy: f.y,
          r: f.r * 0.37,
          fill: "#8b511d",
          stroke: "#e4a637",
          "stroke-width": 3,
        },
        g
      );
      addFill(rim, baseDelay + 1250);

      const disk = make(
        "circle",
        {
          cx: f.x,
          cy: f.y,
          r: f.r * 0.315,
          fill: "url(#sf-disk)",
          stroke: "#38200f",
          "stroke-width": 2,
        },
        g
      );
      addFill(disk, baseDelay + 1320);

      const innerDisk = make(
        "circle",
        { cx: f.x, cy: f.y, r: f.r * 0.25, fill: "#39200f", opacity: 0.9 },
        g
      );
      addFill(innerDisk, baseDelay + 1380);

      const seedCount = Math.floor(f.r * 2.3);
      for (let i = 0; i < seedCount; i++) {
        const rr = f.r * 0.29 * Math.sqrt((i + 0.5) / seedCount);
        const a = i * 2.39996 + index * 0.4;
        const x = f.x + Math.cos(a) * rr;
        const y = f.y + Math.sin(a) * rr;
        const dot = make(
          "circle",
          {
            cx: x,
            cy: y,
            r: 0.65 + (i % 4) * 0.12,
            fill: i % 3 === 0 ? "#d09a48" : i % 2 === 0 ? "#17100b" : "#6b421f",
            opacity: 0.85,
          },
          g
        );
        dot.classList.add("petalfill");
        sequence.push({
          el: dot,
          delay: baseDelay + 1400 + i * 2.5,
          kind: "fill",
        });
      }

      // Golden Pollen Flecks
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const r = f.r * (0.9 + 0.07 * Math.sin(i * 4));
        const x = f.x + Math.cos(a) * r;
        const y = f.y + Math.sin(a) * r;
        const fleck = make(
          "path",
          {
            d: `M${x} ${y} l${Math.cos(a + 0.4) * 4} ${Math.sin(a + 0.4) * 4}`,
            stroke: "#f59e0b",
            "stroke-width": 1.4,
            "stroke-linecap": "round",
            fill: "none",
            class: "petalfill",
            opacity: 0.75,
          },
          g
        );
        sequence.push({ el: fleck, delay: baseDelay + 1150 + i * 20, kind: "fill" });
      }
    };

    FLOWERS.forEach(buildFlower);

    // Measure stroke lengths and schedule reveal
    sequence.forEach((item) => {
      if (item.kind === "line") {
        item.el.style.setProperty("--length", item.el.getTotalLength());
      }
    });

    const ordered = sequence.slice().sort((a, b) => a.delay - b.delay);
    ordered.forEach((item) => {
      timeouts.push(
        setTimeout(() => {
          if (item.kind === "line") {
            item.el.classList.add("draw");
          } else {
            item.el.classList.add("show");
          }
        }, item.delay)
      );
    });

    // Reveal caption & action button once all 5 flowers finish blooming
    timeouts.push(
      setTimeout(() => {
        setIsBloomed(true);
      }, 4350)
    );

    // Smoothly auto-advance into the scrapbook after admiring the full bloom
    timeouts.push(
      setTimeout(() => {
        triggerExit();
      }, 7200)
    );

    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, []);

  return (
      <div
        className={`min-h-[100dvh] flex flex-col items-center justify-center px-4 py-6 relative transition-all duration-700 ${
          isExiting ? "opacity-0 scale-105" : "opacity-100 scale-100"
        }`}
      >
      {/* Floating Warm Sunlight Motes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {FLOATING_MOTES.map((mote, i) => (
          <span
            key={i}
            style={{
              left: mote.left,
              top: mote.top,
              width: mote.size,
              height: mote.size,
              "--dur": mote.dur,
              "--delay": mote.delay,
            }}
            className="animate-mote absolute rounded-full bg-amber-300/80 shadow-[0_0_12px_rgba(251,191,36,0.9)]"
          />
        ))}
      </div>

      {/* Main Sunflower SVG Canvas (Transparent over Gingham Background) */}
      <div className="relative w-full max-w-[440px] sm:max-w-[480px] aspect-[440/560] flex items-center justify-center">
        <svg
          viewBox="60 230 440 585"
          role="img"
          aria-label="A cluster of sunflowers gradually drawn into bloom"
          className="w-full h-full overflow-visible drop-shadow-[0_14px_24px_rgba(30,41,59,0.16)]"
        >
          <defs>
            {/* Warm Golden Sunlit Halo for Light Gingham Background */}
            <radialGradient id="sf-sunHalo">
              <stop offset="0%" stopColor="#fffbeb" stopOpacity="0.88" />
              <stop offset="55%" stopColor="#fef08a" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="sf-stem" x1="0" y1="0" x2="1" y2="0">
              <stop stopColor="#32471c" />
              <stop offset=".35" stopColor="#78913a" />
              <stop offset=".6" stopColor="#526d2c" />
              <stop offset="1" stopColor="#1e3219" />
            </linearGradient>
            <linearGradient id="sf-leaf" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#a0a84c" />
              <stop offset=".4" stopColor="#617d2c" />
              <stop offset="1" stopColor="#243a1b" />
            </linearGradient>
            <linearGradient id="sf-petalA" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#fff3a1" />
              <stop offset=".32" stopColor="#ffd94d" />
              <stop offset=".7" stopColor="#f5a91d" />
              <stop offset="1" stopColor="#b96511" />
            </linearGradient>
            <linearGradient id="sf-petalB" x1="0" y1="0" x2=".8" y2="1">
              <stop stopColor="#fff0a0" />
              <stop offset=".45" stopColor="#ffcb35" />
              <stop offset="1" stopColor="#d88113" />
            </linearGradient>
            <radialGradient id="sf-disk">
              <stop stopColor="#8c4b1c" />
              <stop offset=".58" stopColor="#573016" />
              <stop offset=".82" stopColor="#2d1a10" />
              <stop offset="1" stopColor="#130d08" />
            </radialGradient>
          </defs>

          {/* Soft Sunlit Aura behind the Bouquet */}
          <ellipse cx="275" cy="485" rx="205" ry="225" fill="url(#sf-sunHalo)" />

          {/* Animated Flower Group */}
          <g
            ref={flowersGroupRef}
            className={isBloomed ? "animate-bouquet-sway" : ""}
          />
        </svg>
      </div>

      {/* Cursive Caption & Smooth Continue Pill */}
      <div
        className={`mt-2 flex flex-col items-center text-center transition-all duration-700 ${
          isBloomed
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <p
          style={{ fontFamily: bodyFont }}
          className="text-2xl sm:text-3xl text-slate-800 drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]"
        >
          {caption}
        </p>

        <button
          type="button"
          onClick={triggerExit}
          style={{ fontFamily: bodyFont }}
          className="mt-3 rounded-full bg-white/90 hover:bg-white px-6 py-1.5 text-xl sm:text-2xl text-sky-900 shadow-md border border-amber-200/90 transition-transform hover:scale-105 cursor-pointer"
        >
          Open Scrapbook →
        </button>
      </div>
    </div>
  );
}