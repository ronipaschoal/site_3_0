"use client";

import { useEffect } from "react";

/**
 * Drives every parallax layer on the page from a single scroll listener.
 *
 * `[data-scene]` marks an element whose position is the reference, and must
 * not move itself. Its value says when its layers are at rest: "start" (scene
 * top at the viewport top), "center" or "end" (bottom at the bottom).
 *
 * Layers inside it take:
 * - `data-y`: share of the scroll distance added vertically. Positive lags
 *   behind (far away), negative runs ahead (close to the viewer).
 * - `data-x`: how far to the right it starts, easing to rest at the centre.
 * - `data-flow`: SVG paths only. Runs the dash along the path instead of
 *   moving the element, so a signal travels as the page scrolls.
 * - `data-wide`: only moves from tablets up, where there is room for it.
 */
export default function Parallax() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const wide = matchMedia("(width >= 48rem)");

    const layers = [
      ...document.querySelectorAll<HTMLElement>("[data-y], [data-x], [data-flow]"),
    ];
    const scenes = [
      ...document.querySelectorAll<HTMLElement>("[data-scene]"),
    ].map((element) => ({
      element,
      anchor: element.dataset.scene,
      top: 0,
      height: 0,
      layers: layers
        .filter((layer) => layer.parentElement?.closest("[data-scene]") === element)
        .map((layer) => ({
          element: layer,
          y: Number(layer.dataset.y ?? 0),
          x: Number(layer.dataset.x ?? 0),
          flow: Number(layer.dataset.flow ?? 0),
          wideOnly: "wide" in layer.dataset,
        })),
    }));

    let viewport = 0;
    let frame = 0;

    const render = () => {
      frame = 0;
      const scroll = window.scrollY;
      for (const scene of scenes) {
        const start = scroll - scene.top;
        const end = start + viewport - scene.height;
        // Off screen, with a margin for layers that spill out of the scene.
        if (start > scene.height + viewport || end < -scene.height - viewport) {
          continue;
        }
        const distance =
          scene.anchor === "start"
            ? start
            : scene.anchor === "end"
              ? end
              : (start + end) / 2;
        for (const layer of scene.layers) {
          if (reduced.matches || (layer.wideOnly && !wide.matches)) {
            layer.element.style.transform = "";
            layer.element.style.strokeDashoffset = "";
            continue;
          }
          if (layer.flow) {
            // At rest the signal sits halfway along the 900 unit dash cycle.
            layer.element.style.strokeDashoffset = `${-380 - distance * layer.flow}`;
            continue;
          }
          const x = Math.max(0, -distance) * layer.x;
          layer.element.style.transform = `translate3d(${x.toFixed(1)}px, ${(distance * layer.y).toFixed(1)}px, 0)`;
        }
      }
    };

    const schedule = () => {
      frame ||= requestAnimationFrame(render);
    };

    const measure = () => {
      viewport = document.documentElement.clientHeight;
      for (const scene of scenes) {
        const rect = scene.element.getBoundingClientRect();
        scene.top = rect.top + window.scrollY;
        scene.height = rect.height;
      }
      schedule();
    };

    // Fonts and images change the page height after the first paint.
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    reduced.addEventListener("change", schedule);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);

  return null;
}
