"use client";

import { useEffect, useRef, useState } from "react";
import { makeTerrain, WIDE, TALL, INTERVAL } from "./terrain";

/**
 * Lights up the whole contour line at the elevation under the pointer and
 * reports it in the sheet margin, like running a finger along a survey map.
 */
export default function ContourTracer({ layoutId }: { layoutId: "wide" | "tall" }) {
  const [feet, setFeet] = useState<number | null>(null);
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const layout = layoutId === "wide" ? WIDE : TALL;
    const sheet = ref.current?.parentElement;
    const svg = sheet?.querySelector("svg");
    if (!sheet || !svg) return;
    const { elevation } = makeTerrain(layout);
    let lit: Element | null = null;
    let frame = 0;

    const light = (level: number | null) => {
      const next = level === null ? null : svg.querySelector(`path[data-feet="${level}"]`);
      if (next === lit) return;
      lit?.classList.remove("is-traced");
      next?.classList.add("is-traced");
      lit = next;
      setFeet(level);
    };

    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const ctm = svg.getScreenCTM();
        if (!ctm) return;
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
        const u = p.x / layout.width;
        const v = p.y / layout.height;
        if (u < 0 || u > 1 || v < 0 || v > 1) return light(null);
        const level = Math.round(elevation(u, v) / INTERVAL) * INTERVAL;
        light(level >= INTERVAL ? level : null);
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      light(null);
    };
    svg.addEventListener("pointermove", onMove);
    svg.addEventListener("pointerdown", onMove);
    svg.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      svg.removeEventListener("pointermove", onMove);
      svg.removeEventListener("pointerdown", onMove);
      svg.removeEventListener("pointerleave", onLeave);
    };
  }, [layoutId]);

  return (
    <p ref={ref} className={feet === null ? "topo-readout" : "topo-readout is-active"} aria-live="off">
      {feet === null ? (
        <span>
          <span className="topo-readout-fine">Run your cursor over the map to trace a contour</span>
          <span className="topo-readout-coarse">Tap the map to trace a contour</span>
        </span>
      ) : (
        <span>
          Contour <strong>{feet.toLocaleString("en-US")} ft</strong>
        </span>
      )}
    </p>
  );
}
