"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ScrollChapter {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  start: number; // 0..1
  end: number;   // 0..1
  align?: "left" | "center" | "right";
  cta?: React.ReactNode;
}

interface ScrollVideoShowcaseProps {
  framesBasePath: string;
  frameCount: number;
  posterSrc: string;
  fallbackVideoSrc?: string;
  backgroundColor?: string;
  textTheme?: "dark" | "light";
  heightClass?: string;
  chapters: ScrollChapter[];
  scrollHint?: string;
}

function ChapterOverlay({
  chapter,
  progress,
  textTheme,
}: {
  chapter: ScrollChapter;
  progress: MotionValue<number>;
  textTheme: "dark" | "light";
}) {
  const span = chapter.end - chapter.start;
  const fadeInEnd = chapter.start + Math.min(0.08, span * 0.25);
  const fadeOutStart = chapter.end - Math.min(0.08, span * 0.25);

  const opacity = useTransform(
    progress,
    [chapter.start, fadeInEnd, fadeOutStart, chapter.end],
    [0, 1, 1, 0]
  );
  const y = useTransform(
    progress,
    [chapter.start, fadeInEnd, fadeOutStart, chapter.end],
    [28, 0, 0, -24]
  );

  const alignClass =
    chapter.align === "left"
      ? "items-start text-left max-w-xl left-6 md:left-16"
      : chapter.align === "right"
      ? "items-end text-right max-w-xl right-6 md:right-16"
      : "items-center text-center max-w-3xl left-1/2 -translate-x-1/2";

  const isLightText = textTheme === "dark";

  return (
    <motion.div
      style={{ opacity, y }}
      className={cn(
        "pointer-events-none absolute top-[14%] md:top-[16%] z-20 flex w-[90%] flex-col gap-3 px-2",
        chapter.align === "center" ? "" : "md:top-[38%]",
        alignClass
      )}
    >
      {chapter.eyebrow && (
        <span
          className={cn(
            "text-xs font-semibold uppercase tracking-[0.22em]",
            isLightText ? "text-[#c8a97e]" : "text-[#8a6d43]"
          )}
        >
          {chapter.eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "text-4xl font-semibold leading-[1.04] tracking-[-0.035em] sm:text-5xl md:text-6xl lg:text-7xl",
          isLightText ? "text-[#f5f5f7]" : "text-[#1d1d1f]"
        )}
      >
        {chapter.title}
      </h2>
      {chapter.description && (
        <p
          className={cn(
            "max-w-lg text-base font-normal leading-relaxed sm:text-lg",
            isLightText ? "text-[#a1a1a6]" : "text-[#4a4a4f]"
          )}
        >
          {chapter.description}
        </p>
      )}
      {chapter.cta && (
        <div className="pointer-events-auto mt-3">{chapter.cta}</div>
      )}
    </motion.div>
  );
}

export function ScrollVideoShowcase({
  framesBasePath,
  frameCount,
  posterSrc,
  fallbackVideoSrc,
  backgroundColor = "#000000",
  textTheme = "dark",
  heightClass = "h-[360vh]",
  chapters,
  scrollHint,
}: ScrollVideoShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef(0);
  const [loadedPct, setLoadedPct] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const hintOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);
  const barScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const drawImageCover = (img: HTMLImageElement) => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, targetW, targetH);

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = targetW / targetH;
      let drawW = targetW;
      let drawH = targetH;
      let offsetX = 0;
      let offsetY = 0;

      // Keep the entire shoe framed gracefully on both mobile & desktop
      if (canvasRatio > imgRatio) {
        drawH = targetH;
        drawW = drawH * imgRatio;
        offsetX = (targetW - drawW) / 2;
      } else {
        drawW = targetW;
        drawH = drawW / imgRatio;
        offsetY = (targetH - drawH) / 2;
      }

      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    };

    const drawClosest = (index: number) => {
      const frames = framesRef.current;
      let img = frames[index];
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset < frameCount; offset++) {
          const prev = frames[index - offset];
          if (prev && prev.complete && prev.naturalWidth > 0) {
            img = prev;
            break;
          }
          const next = frames[index + offset];
          if (next && next.complete && next.naturalWidth > 0) {
            img = next;
            break;
          }
        }
      }
      if (img && img.complete && img.naturalWidth > 0) {
        drawImageCover(img);
      }
    };

    // Draw poster immediately for zero-latency LCP
    const posterImg = new Image();
    posterImg.src = posterSrc;
    posterImg.onload = () => {
      if (loadedPct === 0) drawImageCover(posterImg);
    };

    // Preload frames progressively
    framesRef.current = new Array(frameCount).fill(null);
    let loaded = 0;

    const loadFrame = (i: number) => {
      const img = new Image();
      img.decoding = "async";
      img.src = `${framesBasePath}/frame_${String(i + 1).padStart(4, "0")}.webp`;
      img.onload = () => {
        loaded++;
        if (i === 0 || loaded % 12 === 0 || loaded === frameCount) {
          setLoadedPct(Math.round((loaded / frameCount) * 100));
        }
        if (i === currentFrameRef.current || i === 0) {
          drawClosest(currentFrameRef.current);
        }
      };
      framesRef.current[i] = img;
    };

    // Prioritize first 16 frames immediately, then stream the rest
    for (let i = 0; i < Math.min(16, frameCount); i++) loadFrame(i);
    const timer = window.setTimeout(() => {
      for (let i = 16; i < frameCount; i++) loadFrame(i);
    }, 60);

    let rafId = 0;
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const idx = Math.min(frameCount - 1, Math.max(0, Math.round(latest * (frameCount - 1))));
      if (idx !== currentFrameRef.current) {
        currentFrameRef.current = idx;
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => drawClosest(idx));
      }
    });

    const onResize = () => drawClosest(currentFrameRef.current);
    window.addEventListener("resize", onResize);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(rafId);
      unsubscribe();
      window.removeEventListener("resize", onResize);
    };
  }, [framesBasePath, frameCount, posterSrc, backgroundColor, reducedMotion, scrollYProgress]);

  return (
    <section
      ref={containerRef}
      style={{ backgroundColor }}
      className={cn("relative w-full", heightClass)}
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {reducedMotion && fallbackVideoSrc ? (
          <video
            src={fallbackVideoSrc}
            poster={posterSrc}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-contain"
          />
        ) : (
          <canvas
            ref={canvasRef}
            className="h-full w-full block"
            aria-label="Interactive product showcase"
          />
        )}

        {/* Subtle gradient vignette for crisp text readability */}
        <div
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 h-44 z-10",
            textTheme === "dark"
              ? "bg-gradient-to-b from-black/75 via-black/25 to-transparent"
              : "bg-gradient-to-b from-[#e5e1d9]/90 via-[#e5e1d9]/30 to-transparent"
          )}
        />

        {/* Storytelling Chapters */}
        {chapters.map((chapter) => (
          <ChapterOverlay
            key={chapter.id}
            chapter={chapter}
            progress={scrollYProgress}
            textTheme={textTheme}
          />
        ))}

        {/* Scroll hint */}
        {scrollHint && (
          <motion.div
            style={{ opacity: hintOpacity }}
            className={cn(
              "pointer-events-none absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium uppercase tracking-[0.2em]",
              textTheme === "dark" ? "text-white/60" : "text-black/55"
            )}
          >
            <span>{scrollHint}</span>
            <span
              className={cn(
                "block h-6 w-px animate-pulse",
                textTheme === "dark" ? "bg-white/50" : "bg-black/40"
              )}
            />
          </motion.div>
        )}

        {/* Hairline scroll progress bar */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] bg-white/10">
          <motion.div
            style={{ scaleX: barScaleX }}
            className={cn(
              "h-full origin-left",
              textTheme === "dark" ? "bg-[#c8a97e]" : "bg-[#1d1d1f]"
            )}
          />
        </div>

        {/* Subtle frame stream indicator while loading */}
        {!reducedMotion && loadedPct > 0 && loadedPct < 100 && (
          <span
            className={cn(
              "pointer-events-none absolute bottom-4 right-5 z-20 text-[10px] font-medium tabular-nums tracking-wider",
              textTheme === "dark" ? "text-white/35" : "text-black/35"
            )}
          >
            {loadedPct}%
          </span>
        )}
      </div>
    </section>
  );
}
