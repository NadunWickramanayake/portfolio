"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { profile } from "@/data/portfolio";

type Slide = { src?: string; label?: string; gradient?: string };

const placeholders: Slide[] = [
  { label: profile.initials, gradient: "linear-gradient(135deg,#4F46E5,#E8453C)" },
  { label: "</>", gradient: "linear-gradient(135deg,#0E9F8E,#2563EB)" },
  { label: "👋", gradient: "linear-gradient(135deg,#E8453C,#F59E0B)" },
];

const THRESHOLD = 60; 

export default function Avatar() {
  const slides: Slide[] = profile.photos.length ? profile.photos.map((src) => ({ src })) : placeholders;
  const n = slides.length;

  const [top, setTop] = useState(0);
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startX = useRef(0);
  const moved = useRef(false);

  const go = (step: number) => setTop((t) => (t + step + n) % n);

  function onDown(e: React.PointerEvent) {
    if (n < 2) return;
    setDragging(true);
    moved.current = false;
    startX.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function onMove(e: React.PointerEvent) {
    if (!dragging) return;
    const d = e.clientX - startX.current;
    if (Math.abs(d) > 5) moved.current = true;
    setDx(d);
  }
  function onUp() {
    if (!dragging) return;
    setDragging(false);
    if (Math.abs(dx) > THRESHOLD || !moved.current) go(1);
    setDx(0);
  }
  function onKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label="Photos of me. Swipe, tap, or use the arrow keys to see the next one."
        tabIndex={n > 1 ? 0 : -1}
        onKeyDown={onKey}
        className="relative h-[190px] w-[130px] select-none sm:h-[260px] sm:w-[200px]"
      >
        {slides.map((s, i) => {
          const k = (i - top + n) % n; // 0 = top card
          const isTop = k === 0;
          const tilt = k === 0 ? dx / 14 : k % 2 ? 5 * k : -5 * k;
          const transform = isTop
            ? `translateX(${dx}px) rotate(${tilt}deg)`
            : `translateY(${k * 6}px) scale(${1 - k * 0.06}) rotate(${tilt}deg)`;
          return (
            <div
              key={i}
              onPointerDown={isTop ? onDown : undefined}
              onPointerMove={isTop ? onMove : undefined}
              onPointerUp={isTop ? onUp : undefined}
              onPointerCancel={isTop ? onUp : undefined}
              aria-hidden={!isTop}
              className="absolute inset-0 overflow-hidden rounded-3xl border border-line shadow-lg"
              style={{
                transform,
                zIndex: n - k,
                opacity: k > 2 ? 0 : 1,
                transition: isTop && dragging ? "none" : "transform 0.35s cubic-bezier(.2,.8,.2,1), opacity .3s",
                touchAction: "pan-y",
                cursor: n > 1 ? (dragging ? "grabbing" : "grab") : "default",
                backgroundImage: s.gradient,
              }}
            >
              {s.src ? (
                <Image src={s.src} alt={isTop ? `Photo ${i + 1} of ${profile.name}` : ""} fill sizes="170px" priority={i === 0} draggable={false} className="pointer-events-none object-cover" />
              ) : (
                <div className="grid h-full w-full place-items-center text-5xl font-extrabold tracking-tight text-white sm:text-6xl">{s.label}</div>
              )}
            </div>
          );
        })}
      </div>

      {n > 1 && (
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {slides.map((_, i) => (
            <span key={i} className={`h-1.5 rounded-full transition-all ${i === top ? "w-4 bg-fg" : "w-1.5 bg-line"}`} />
          ))}
          <span className="ml-2 text-xs text-muted">swipe</span>
        </div>
      )}
    </div>
  );
}