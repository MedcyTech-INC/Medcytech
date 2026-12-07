"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface DealCard {
  label: string;
  content: React.ReactNode;
  hoverContent?: React.ReactNode;
}

export interface CardDealProps {
  cards: DealCard[];
  tint?: string;
  curl?: number;
  className?: string;
  children?: React.ReactNode;
}

function clamp01(v: number) {
  return Math.min(1, Math.max(0, v));
}

export function CardDeal({
  cards,
  tint = "#0a45ff",
  curl = 100,
  className,
  children,
}: CardDealProps) {
  const outerRef = React.useRef<HTMLDivElement | null>(null);
  const cardRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);

  React.useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const span = Math.max(1, outer.offsetHeight - vh);
      const scrolled = clamp01(-rect.top / span);
      const p = reduced ? 1 : scrolled;
      const form = reduced ? 1 : clamp01((p - 0.14) / 0.72);

      outer.style.setProperty("--p", p.toFixed(4));
      outer.style.setProperty("--form", form.toFixed(4));

      const n = Math.max(1, cards.length);
      const curlFactor = clamp01(curl / 100);

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        if (reduced) {
          el.style.opacity = "1";
          el.style.transform = "none";
          return;
        }
        const start = 0.08 + (idx / n) * 0.42;
        const end = Math.min(0.92, start + 0.28);
        const raw = clamp01((p - start) / Math.max(0.01, end - start));
        // Smooth ease-out cubic
        const t = 1 - Math.pow(1 - raw, 3);
        const inv = 1 - t;

        const translateY = inv * 52; // vh
        const dir = idx % 2 === 0 ? -1 : 1;
        const rotX = inv * 24 * curlFactor;
        const rotZ = inv * 7 * dir * curlFactor;
        const scale = 0.88 + 0.12 * t;

        el.style.opacity = String(clamp01(raw * 2.2));
        el.style.transform = `perspective(1200px) translate3d(0, ${translateY.toFixed(2)}vh, 0) rotateX(${rotX.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [cards.length, curl]);

  return (
    <div
      ref={outerRef}
      className={cn(
        "relative w-full min-h-[210svh] max-sm:min-h-[165svh]",
        className
      )}
      style={
        {
          "--p": "0",
          "--form": "0",
        } as React.CSSProperties
      }
    >
      <div className="sticky top-0 flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-4 py-14 sm:px-8">
        {/* Background bloom, night gradient & intro headline */}
        {children}

        {/* Dealt Grid */}
        <div className="relative z-10 flex w-full max-w-[1060px] flex-wrap items-stretch justify-center gap-4 sm:gap-5">
          {cards.map((card, idx) => {
            const isLit = hoveredIdx === idx;
            return (
              <div
                key={card.label}
                ref={(node) => {
                  cardRefs.current[idx] = node;
                }}
                aria-label={card.label}
                data-lit={isLit ? "true" : "false"}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx((cur) => (cur === idx ? null : cur))}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx((cur) => (cur === idx ? null : cur))}
                onClick={() => setHoveredIdx((cur) => (cur === idx ? null : idx))}
                tabIndex={0}
                className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] h-[215px] sm:h-[240px] rounded-2xl overflow-hidden shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)] transition-[box-shadow,transform] duration-300 ease-out will-change-transform cursor-pointer focus:outline-none"
                style={
                  {
                    "--deal-bg": isLit ? tint : "#ffffff",
                    "--deal-ink": isLit ? "#ffffff" : "#11231E",
                    "--deal-mute": isLit ? "rgba(255,255,255,0.85)" : "#526961",
                  } as React.CSSProperties
                }
              >
                <div className="relative h-full w-full bg-[var(--deal-bg,#fff)] text-[var(--deal-ink,#11231E)] transition-colors duration-300">
                  <div
                    className={cn(
                      "h-full w-full transition-opacity duration-250",
                      isLit && card.hoverContent ? "opacity-0 pointer-events-none" : "opacity-100"
                    )}
                  >
                    {card.content}
                  </div>
                  {card.hoverContent ? (
                    <div
                      className={cn(
                        "absolute inset-0 h-full w-full transition-opacity duration-250",
                        isLit ? "opacity-100" : "opacity-0 pointer-events-none"
                      )}
                    >
                      {card.hoverContent}
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
