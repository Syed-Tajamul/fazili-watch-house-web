"use client";

import React from "react";
import Link from "next/link";

import { Img } from "@/components/general/BaseComponents";
import type { Watch } from "@/lib/store-data";
import { formatMoney } from "@/lib/store-data";
import { AppRoutes, buildRoute } from "@/routes/routes";
import { cn } from "@/utils/helper";

const CARD_TONES = ["#e5dac5", "#dae7be", "#cddced"];
const BRAND_TONE_MAP: Record<string, string> = {
  titan: "#e5dac5",
  fastrack: "#dae7be",
  casio: "#cddced",
};

interface ArrivalsDeckProps {
  watches: Watch[];
  isLoading: boolean;
}

export const ArrivalsDeck: React.FC<ArrivalsDeckProps> = ({
  watches,
  isLoading,
}) => {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const sceneRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<Array<HTMLAnchorElement | null>>([]);

  const [paused, setPaused] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const [reducedMotion, setReducedMotion] = React.useState(false);
  const [frontIndex, setFrontIndex] = React.useState(0);

  const items = React.useMemo(() => {
    const inStock = watches.filter((w) => w.stock > 0 && w.image);
    const arrivals = inStock.filter((w) => w.newArrival);
    const rest = inStock.filter((w) => !w.newArrival);
    return [...arrivals, ...rest].slice(0, 6);
  }, [watches]);

  const count = items.length;
  const step = count > 0 ? 360 / count : 60;
  const staticMode = reducedMotion || count < 3;

  const angleRef = React.useRef(0);
  const tweenRef = React.useRef<{
    from: number;
    to: number;
    start: number;
  } | null>(null);
  const frontRef = React.useRef(0);
  const touchStartRef = React.useRef<{ x: number; y: number } | null>(null);
  const swipedRef = React.useRef(false);

  const paintCards = React.useCallback(
    (currentAngle: number) => {
      if (count === 0) return;
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const rotation =
          ((((currentAngle + i * step + 180) % 360) + 360) % 360) - 180;
        card.style.setProperty("--card-angle", `${rotation}deg`);
      });
      if (!staticMode) {
        const nextIndex =
          ((Math.round(-currentAngle / step) % count) + count) % count;
        if (nextIndex !== frontRef.current) {
          frontRef.current = nextIndex;
          setFrontIndex(nextIndex);
        }
      }
    },
    [count, staticMode, step]
  );

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener("change", syncMotion);
    return () => mq.removeEventListener("change", syncMotion);
  }, []);

  React.useEffect(() => {
    angleRef.current = 0;
    tweenRef.current = null;
    frontRef.current = 0;
    paintCards(0);
  }, [count, paintCards]);

  React.useEffect(() => {
    if (staticMode || count === 0) return;

    let frameId = 0;
    let lastTime = 0;
    let onScreen = true;

    const tick = (now: number) => {
      frameId = 0;
      if (!rootRef.current) return;

      const tween = tweenRef.current;
      if (tween) {
        const t = Math.min(1, (now - tween.start) / 650);
        const eased = t * t * (3 - 2 * t);
        angleRef.current = tween.from + (tween.to - tween.from) * eased;
        if (t >= 1) {
          tweenRef.current = null;
        }
      } else if (lastTime && !paused && !hovered && !focused) {
        angleRef.current -= Math.min(now - lastTime, 40) * 0.003;
      }

      lastTime = now;
      paintCards(angleRef.current);

      if (
        onScreen &&
        !document.hidden &&
        (tweenRef.current !== null || (!paused && !hovered && !focused))
      ) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (
        !frameId &&
        onScreen &&
        !document.hidden &&
        (tweenRef.current !== null || (!paused && !hovered && !focused))
      ) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        onScreen = entries[0]?.isIntersecting ?? true;
        lastTime = 0;
        schedule();
      },
      { threshold: 0.05 }
    );
    if (rootRef.current) observer.observe(rootRef.current);

    const onVisibility = () => {
      lastTime = 0;
      schedule();
    };
    document.addEventListener("visibilitychange", onVisibility);

    schedule();

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [count, focused, hovered, paintCards, paused, staticMode]);

  const browse = (direction: 1 | -1) => {
    if (count === 0) return;
    setPaused(true);
    setHovered(false);

    if (staticMode) {
      const next = Math.max(0, Math.min(count - 1, frontIndex + direction));
      cardRefs.current[next]?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "nearest",
        inline: "center",
      });
      frontRef.current = next;
      setFrontIndex(next);
      return;
    }

    const target = (Math.round(angleRef.current / step) - direction) * step;
    tweenRef.current = {
      from: angleRef.current,
      to: target,
      start: performance.now(),
    };
    const nextIdx = ((Math.round(-target / step) % count) + count) % count;
    frontRef.current = nextIdx;
    setFrontIndex(nextIdx);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      browse(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      browse(-1);
    }
  };

  if (isLoading) {
    return (
      <div className="hero-stage flex items-center justify-center">
        <div className="w-[210px] h-[330px] rounded-[10px] bg-white/10 border border-white/15 animate-pulse" />
      </div>
    );
  }

  if (count === 0) {
    return (
      <div className="hero-stage flex items-center justify-center">
        <div className="w-[240px] h-[240px] rounded-full bg-[#f1f0e7]/10 border border-[#59634f] flex items-center justify-center text-center p-6 text-xs text-[#bfc5b6]">
          Featured watches coming soon
        </div>
      </div>
    );
  }

  return (
    <div className="hero-stage">
      <div
        ref={rootRef}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setFocused(false);
          }
        }}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="New arrival watches"
        className={cn(
          "arrivals-deck focus:outline-none focus-visible:ring-2 focus-visible:ring-lime",
          count > 6 && "arrivals-many",
          staticMode && "arrivals-static",
          (paused || hovered || focused || staticMode) && "is-paused"
        )}
        style={{ "--arrival-count": count } as React.CSSProperties}
      >
        <div className="arrivals-heading">
          <span className="arrivals-heading-label">NEW ARRIVALS</span>
          <span className="arrivals-live">
            {staticMode ? "THE LATEST EDIT" : "ON ROTATION"}
            <i aria-hidden="true" />
          </span>
        </div>

        <div
          ref={sceneRef}
          className="arrivals-scene"
          onPointerDown={(e) => {
            if (e.pointerType === "touch" && !staticMode) {
              touchStartRef.current = { x: e.clientX, y: e.clientY };
            }
          }}
          onPointerUp={(e) => {
            const start = touchStartRef.current;
            if (!start) return;
            const dx = e.clientX - start.x;
            const dy = e.clientY - start.y;
            touchStartRef.current = null;
            if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy)) {
              swipedRef.current = true;
              window.setTimeout(() => {
                swipedRef.current = false;
              }, 350);
              browse(dx < 0 ? 1 : -1);
            }
          }}
        >
          <div className="arrivals-floor" aria-hidden="true" />
          <div className="arrivals-ring">
            {items.map((watch, i) => {
              const tone =
                BRAND_TONE_MAP[watch.brand.toLowerCase()] ??
                CARD_TONES[i % CARD_TONES.length];
              return (
                <Link
                  key={watch.uuid}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  href={buildRoute(AppRoutes.Product, { id: watch.uuid })}
                  onClick={(e) => {
                    if (swipedRef.current) {
                      swipedRef.current = false;
                      e.preventDefault();
                      e.stopPropagation();
                    }
                  }}
                  aria-label={`Explore ${watch.brand} ${watch.name}, ${formatMoney(watch.price)}`}
                  className="arrival-card"
                  style={
                    {
                      "--card-angle": `${i * step}deg`,
                      "--card-tone": tone,
                    } as React.CSSProperties
                  }
                >
                  <div className="arrival-tags">
                    <span>NEW IN</span>
                    <span>{watch.movement || watch.category}</span>
                  </div>
                  <div className="arrival-photo">
                    <Img
                      src={watch.image}
                      alt={`${watch.brand} ${watch.name}`}
                      width={240}
                      height={240}
                    />
                  </div>
                  <div className="arrival-info">
                    <span className="arrival-info-brand">
                      {watch.brand} / {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="line-clamp-2">{watch.name}</h3>
                    <div className="arrival-price">
                      <strong>{formatMoney(watch.price)}</strong>
                      <span aria-hidden="true">↗</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="arrivals-controls">
          <button
            type="button"
            onClick={() => browse(-1)}
            aria-label="Previous new arrival"
          >
            ←
          </button>
          <span className="arrivals-position" aria-live="off">
            {String((count > 0 ? frontIndex % count : 0) + 1).padStart(2, "0")}{" "}
            / {String(count).padStart(2, "0")}
          </span>
          {!staticMode && (
            <button
              type="button"
              className="arrivals-play"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              aria-label={`${paused ? "Resume" : "Pause"} new arrivals rotation`}
            >
              {paused ? "▶ Play" : "Ⅱ Pause"}
            </button>
          )}
          <button
            type="button"
            onClick={() => browse(1)}
            aria-label="Next new arrival"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArrivalsDeck;
