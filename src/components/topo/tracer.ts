import { makeTerrain, WIDE, TALL, INTERVAL } from "./terrain";

const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * Each newly lit contour takes the next color in this list. A line keeps its
 * color while it fades, and only changes when it is lit again.
 */
export const TRACE_COLORS = [
  "#e0342b", // red
  "#f07a17", // orange
  "#e3b200", // yellow
  "#2f9e48", // green
  "#1f8fb3", // teal
  "#2f62d6", // blue
  "#6a3fc8", // indigo
  "#b23aa8", // violet
];
let nextColor = 0;

/**
 * Contour tracing for one map sheet. The base map never changes: the traced
 * line is copied into its own small SVG layer above it, which lights at once
 * and fades out on the compositor, so tracing never repaints the contour field.
 */
export function attachTracer(sheet: HTMLElement, onLevel: (feet: number | null) => void) {
  const layout = sheet.classList.contains("topo-sheet--wide") ? WIDE : TALL;
  const base = sheet.querySelector<SVGSVGElement>("svg.topo-svg");
  const layer = sheet.querySelector<HTMLElement>(".topo-trace-layer");
  if (!base || !layer) return () => {};
  const { elevation } = makeTerrain(layout);
  const viewBox = base.getAttribute("viewBox") ?? "";
  // Keep the traced line off the photo: clip to the sheet minus the photo mat.
  const { width: W, height: H, summit } = layout;
  const m = summit.size / 2 + 6;
  const cx = summit.u * W, cy = summit.v * H;
  const clipD = `M0 0H${W}V${H}H0Z M${cx - m} ${cy - m}H${cx + m}V${cy + m}H${cx - m}Z`;
  const clipId = `trace-clip-${layout.id}`;

  // One overlay per contour level, built on first use and then only toggled,
  // so tracing changes a class rather than the DOM.
  const overlays = new Map<number, SVGSVGElement>();
  const overlay = (feet: number) => {
    let svg = overlays.get(feet);
    if (svg) return svg;
    const src = base.querySelector(`path[data-feet="${feet}"]`);
    if (!src) return null;
    svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", viewBox);
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    svg.setAttribute("class", "topo-trace");
    const defs = document.createElementNS(SVG_NS, "defs");
    const clip = document.createElementNS(SVG_NS, "clipPath");
    clip.setAttribute("id", `${clipId}-${feet}`);
    const hole = document.createElementNS(SVG_NS, "path");
    hole.setAttribute("d", clipD);
    hole.setAttribute("clip-rule", "evenodd");
    clip.appendChild(hole);
    defs.appendChild(clip);
    svg.appendChild(defs);
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", src.getAttribute("d") ?? "");
    path.setAttribute("clip-path", `url(#${clip.id})`);
    // Same weight as the line it traces: tracing changes color, never thickness.
    if (src.classList.contains("topo-contour--index")) path.classList.add("is-index");
    svg.appendChild(path);
    layer.appendChild(svg);
    overlays.set(feet, svg);
    return svg;
  };

  let current: number | null = null;
  const light = (feet: number | null) => {
    if (feet === current) return;
    if (current !== null) overlays.get(current)?.classList.remove("is-lit");
    const svg = feet === null ? null : overlay(feet);
    if (svg) {
      const line = svg.lastElementChild as SVGPathElement;
      line.style.stroke = TRACE_COLORS[nextColor++ % TRACE_COLORS.length];
      svg.classList.add("is-lit");
    }
    current = svg ? feet : null;
    onLevel(current);
  };

  // Map screen points to sheet coordinates from a cached box ("slice" scaling),
  // so a pointer move never forces the browser to measure layout.
  let box = sheet.getBoundingClientRect();
  const measure = () => {
    box = sheet.getBoundingClientRect();
  };
  const ro = new ResizeObserver(measure);
  ro.observe(sheet);
  window.addEventListener("scroll", measure, { passive: true });

  const onMove = (e: PointerEvent) => {
    const scale = Math.max(box.width / W, box.height / H);
    const x = (e.clientX - box.left - (box.width - W * scale) / 2) / scale;
    const y = (e.clientY - box.top - (box.height - H * scale) / 2) / scale;
    const u = x / W;
    const v = y / H;
    if (u < 0 || u > 1 || v < 0 || v > 1) return light(null);
    const feet = Math.round(elevation(u, v) / INTERVAL) * INTERVAL;
    light(feet >= INTERVAL ? feet : null);
  };
  const onLeave = () => light(null);

  // Listen on the sheet, not the SVG: the map's shapes take no pointer events,
  // which spares the browser hit-testing hundreds of KB of paths per move.
  sheet.addEventListener("pointermove", onMove);
  sheet.addEventListener("pointerdown", onMove);
  sheet.addEventListener("pointerleave", onLeave);
  return () => {
    ro.disconnect();
    window.removeEventListener("scroll", measure);
    sheet.removeEventListener("pointermove", onMove);
    sheet.removeEventListener("pointerdown", onMove);
    sheet.removeEventListener("pointerleave", onLeave);
  };
}
