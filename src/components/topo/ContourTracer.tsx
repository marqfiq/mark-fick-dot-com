"use client";

import { useEffect, useRef } from "react";
import { attachTracer } from "./tracer";

/**
 * Lights up the whole contour line at the elevation under the pointer and
 * reports it in the sheet's readout, like running a finger along a survey map.
 */
export default function ContourTracer() {
  const ref = useRef<HTMLDivElement>(null);
  const out = useRef<HTMLParagraphElement>(null);
  const value = useRef<HTMLElement>(null);

  useEffect(() => {
    const sheet = ref.current?.parentElement;
    if (!sheet) return;
    // Update the readout directly; a React render per contour is wasted work.
    return attachTracer(sheet, (feet) => {
      out.current?.classList.toggle("is-active", feet !== null);
      if (feet !== null && value.current) value.current.textContent = `${feet.toLocaleString("en-US")} ft`;
    });
  }, []);

  return (
    <>
      <div ref={ref} className="topo-trace-layer" aria-hidden="true" />
      <p ref={out} className="topo-readout" aria-live="off">
        <span className="topo-readout-idle">
          <span className="topo-readout-fine">Run your cursor over the map to trace a contour</span>
          <span className="topo-readout-coarse">Tap the map to trace a contour</span>
        </span>
        <span className="topo-readout-value">
          Contour <strong ref={value} />
        </span>
      </p>
    </>
  );
}
