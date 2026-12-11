import { buildSheet } from "./contours";
import type { SheetLayout } from "./terrain";
import ContourTracer from "./ContourTracer";

/** One map sheet, rendered at build time. The client tracer layers on top. */
export default function TopoSheet({ layout, className = "" }: { layout: SheetLayout; className?: string }) {
  const { levels, waterD, shoreD, woodD } = buildSheet(layout);
  const { width: W, height: H, summit, lake, route } = layout;
  const px = (u: number) => +(u * W).toFixed(1);
  const py = (v: number) => +(v * H).toFixed(1);
  const s = summit.size;
  const sx = px(summit.u) - s / 2;
  const sy = py(summit.v) - s / 2;
  // The benchmark is pinned to the photo's corner; the route ends on it.
  const end = { x: sx + s + 2, y: sy + s + 2 };
  const pts = [...route.map((r) => ({ x: px(r.u), y: py(r.v) })), end];
  const routeD = pts
    .map((p, i) => {
      if (i === 0) return `M${p.x} ${p.y}`;
      const prev = pts[i - 1];
      const mx = (prev.x + p.x) / 2 + (i % 2 ? 24 : -24);
      const my = (prev.y + p.y) / 2 + (i % 2 ? -10 : 12);
      return `Q${mx.toFixed(1)} ${my.toFixed(1)} ${p.x} ${p.y}`;
    })
    .join("");
  const wide = layout.id === "wide";
  const fs = wide ? 13 : 12;

  return (
    <div className={`topo-sheet topo-sheet--${layout.id} ${className}`}>
      <svg
        className="topo-svg"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="A topographic map with Mark Fick's photo pinned at a benchmark, and his career route from Nationwide in 2016 through Lettuce Innovate and Bowhead to RetroFlow in 2025, ending at the benchmark."
      >
        <defs>
          <clipPath id={`photo-${layout.id}`}>
            <rect x={sx} y={sy} width={s} height={s} />
          </clipPath>
        </defs>
        <path className="topo-wood" d={woodD} />
        <path className="topo-water" d={waterD} fillRule="evenodd" />
        <path className="topo-shore" d={shoreD} />
        <g className="topo-contours">
          {levels.map((l, i) => (
            <path
              key={l.feet}
              d={l.d}
              data-feet={l.feet}
              pathLength={1}
              className={l.index ? "topo-contour topo-contour--index" : "topo-contour"}
              style={{ ["--i" as string]: i }}
            />
          ))}
        </g>
        <text className="topo-water-label" x={px(lake.u)} y={py(lake.v) + 4} textAnchor="middle" fontSize={fs + 2}>
          Coffee Lake
        </text>

        <path className="topo-route-casing" d={routeD} />
        <path className="topo-route" d={routeD} />
        {route.map((r) => {
          const x = px(r.u), y = py(r.v);
          const dx = r.anchor === "end" ? -12 : 12;
          return (
            <g key={r.label} className="topo-waypoint">
              <circle cx={x} cy={y} r={wide ? 6 : 5} />
              <text x={x + dx} y={y + (r.dy ?? 0) - 2} textAnchor={r.anchor} fontSize={fs + 1} className="topo-waypoint-name">
                {r.label}
              </text>
              <text x={x + dx} y={y + (r.dy ?? 0) + fs + 1} textAnchor={r.anchor} fontSize={fs - 1} className="topo-waypoint-year">
                {r.sub}
              </text>
            </g>
          );
        })}


        <rect x={sx - 6} y={sy - 6} width={s + 12} height={s + 12} className="topo-photo-mat" />
        <image
          href="/profile.jpg"
          x={sx}
          y={sy}
          width={s}
          height={s}
          clipPath={`url(#photo-${layout.id})`}
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Mark Fick"
        />
        <g className="topo-benchmark">
          <path d={`M${end.x} ${end.y - 9}L${end.x + 8} ${end.y + 5}H${end.x - 8}Z`} />
          <circle cx={end.x} cy={end.y + 1} r="1.6" className="topo-benchmark-dot" />
          <text x={end.x + 14} y={end.y + 2} fontSize={fs + 1} className="topo-waypoint-name">
            BM Today
          </text>
          <text x={end.x + 14} y={end.y + fs + 6} fontSize={fs - 1} className="topo-waypoint-year">
            You are here
          </text>
        </g>
      </svg>
      <ContourTracer layoutId={layout.id} />
    </div>
  );
}
