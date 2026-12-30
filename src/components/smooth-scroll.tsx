"use client";

import { useEffect, useRef } from "react";

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

type LenisLike = {
  raf: (time: number) => void;
  destroy: () => void;
  on: (event: "scroll", cb: (e: { progress: number }) => void) => void;
};

export function SmoothScroll() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const barEl = progressRef.current;

    const updateNativeProgress = () => {
      if (!barEl) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      barEl.style.transform = `scaleX(${ratio})`;
    };

    if (prefersReduced) {
      updateNativeProgress();
      window.addEventListener("scroll", updateNativeProgress, { passive: true });
      return () => window.removeEventListener("scroll", updateNativeProgress);
    }

    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    const useLenis = hasFinePointer && window.innerWidth >= 1024;

    if (!useLenis) {
      let rafPending = false;
      const onScroll = () => {
        if (rafPending) return;
        rafPending = true;
        requestAnimationFrame(() => {
          updateNativeProgress();
          rafPending = false;
        });
      };
      updateNativeProgress();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      };
    }

    let lenisInstance: LenisLike | null = null;
    let animationFrameId = 0;
    let cancelled = false;

    const start = () => {
      import("lenis").then(({ default: Lenis }) => {
        if (cancelled) return;
        const lenis = new Lenis({
          lerp: 0.085,
          smoothWheel: true,
          wheelMultiplier: 0.9,
          touchMultiplier: 1.4,
          anchors: true,
        });
        lenisInstance = lenis as unknown as LenisLike;

        lenisInstance.on("scroll", ({ progress }) => {
          if (barEl) {
            barEl.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
          }
        });

        updateNativeProgress();

        const raf = (time: number) => {
          if (cancelled) return;
          lenisInstance?.raf(time);
          animationFrameId = requestAnimationFrame(raf);
        };
        animationFrameId = requestAnimationFrame(raf);
      });
    };

    const idleWin = window as IdleWindow;
    let idleId: number | null = null;
    let timerId: ReturnType<typeof globalThis.setTimeout> | null = null;

    if (typeof idleWin.requestIdleCallback === "function") {
      idleId = idleWin.requestIdleCallback(start, { timeout: 400 });
    } else {
      timerId = globalThis.setTimeout(start, 150);
    }

    return () => {
      cancelled = true;
      if (idleId !== null && typeof idleWin.cancelIdleCallback === "function") {
        idleWin.cancelIdleCallback(idleId);
      }
      if (timerId !== null) {
        globalThis.clearTimeout(timerId);
      }
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      lenisInstance?.destroy();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] pointer-events-none bg-transparent"
    >
      <div
        ref={progressRef}
        className="h-full w-full origin-left bg-gradient-to-r from-[#0046d5] via-[#0077ff] to-[#00c8ff] will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
