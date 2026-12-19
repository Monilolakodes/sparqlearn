"use client";

import { useMemo, useState } from "react";

export function ProjectileSim() {
  const [angle, setAngle] = useState(45);
  const [speed, setSpeed] = useState(25);
  const g = 9.8;

  const result = useMemo(() => {
    const rad = (angle * Math.PI) / 180;
    const time = (2 * speed * Math.sin(rad)) / g;
    const range = (speed * speed * Math.sin(2 * rad)) / g;
    const height = (speed * speed * Math.sin(rad) * Math.sin(rad)) / (2 * g);
    return { time, range, height, rad };
  }, [angle, speed]);

  // Build SVG path
  const { path, points, viewW, viewH, groundY, scale } = useMemo(() => {
    const padding = 30;
    const maxRange = Math.max(result.range, 10);
    const maxHeight = Math.max(result.height, 5);
    const viewW = 600;
    const viewH = 320;
    const plotW = viewW - padding * 2;
    const plotH = viewH - padding * 2;
    const scaleX = plotW / (maxRange * 1.15);
    const scaleY = plotH / (maxHeight * 1.3);
    const scale = Math.min(scaleX, scaleY);
    const groundY = viewH - padding;
    const originX = padding;

    const pts: { x: number; y: number }[] = [];
    const steps = 60;
    for (let i = 0; i <= steps; i++) {
      const t = (result.time * i) / steps;
      const x = speed * Math.cos(result.rad) * t;
      const y = speed * Math.sin(result.rad) * t - 0.5 * g * t * t;
      pts.push({ x: originX + x * scale, y: groundY - Math.max(y, 0) * scale });
    }
    const d = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
    return { path: d, points: pts, viewW, viewH, groundY, scale };
  }, [result, speed]);

  const landingX = 30 + result.range * scale;
  const apexX = 30 + (speed * Math.cos(result.rad) * (result.time / 2)) * scale;
  const apexY = groundY - result.height * scale;

  return (
    <div className="space-y-6">
      <div className="rounded-md border border-line-strong bg-surface p-6 sm:p-6">
        <p className="text-sm font-semibold text-text">Launch controls</p>
        <p className="mt-1 text-base leading-normal text-text-muted">
          Change the angle and speed, then watch the path of the projectile.
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="angle" className="text-sm font-semibold text-text">Launch angle</label>
              <span className="font-sans text-sm text-accent tabular-nums">{angle}°</span>
            </div>
            <input
              id="angle"
              type="range"
              min={10}
              max={80}
              step={1}
              value={angle}
              onChange={(e) => setAngle(Number(e.target.value))}
              className="mt-3 w-full accent-accent h-2 cursor-pointer"
            />
            <div className="mt-1 flex justify-between text-xs text-text-soft font-sans tabular-nums">
              <span>10°</span><span>80°</span>
            </div>
          </div>
          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="speed" className="text-sm font-semibold text-text">Initial speed</label>
              <span className="font-sans text-sm text-accent tabular-nums">{speed} m/s</span>
            </div>
            <input
              id="speed"
              type="range"
              min={5}
              max={40}
              step={1}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="mt-3 w-full accent-accent h-2 cursor-pointer"
            />
            <div className="mt-1 flex justify-between text-xs text-text-soft font-sans tabular-nums">
              <span>5 m/s</span><span>40 m/s</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Reading label="Range" value={result.range.toFixed(1)} unit="m" note="Horizontal distance" />
        <Reading label="Max height" value={result.height.toFixed(1)} unit="m" note="Highest point" />
        <Reading label="Time of flight" value={result.time.toFixed(2)} unit="s" note="Total air time" />
      </div>

      <div className="rounded-md border border-line bg-surface p-4 sm:p-6">
        <p className="text-sm font-semibold text-text mb-3">Flight path</p>
        <div className="w-full overflow-x-auto">
          <svg viewBox={`0 0 ${viewW} ${viewH}`} className="w-full min-w-[320px] h-auto" role="img" aria-label={`Projectile path: range ${result.range.toFixed(1)} metres, max height ${result.height.toFixed(1)} metres`}>
            <rect x="0" y="0" width={viewW} height={viewH} fill="var(--surface)" rx="4" />
            {/* ground */}
            <line x1="30" y1={groundY} x2={viewW - 20} y2={groundY} stroke="var(--line-strong)" strokeWidth="1" />
            {/* y-axis */}
            <line x1="30" y1="20" x2="30" y2={groundY} stroke="var(--line)" strokeWidth="1" />
            {/* apex guide */}
            <line x1={apexX} y1={apexY} x2={apexX} y2={groundY} stroke="var(--line)" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="30" y1={apexY} x2={apexX} y2={apexY} stroke="var(--line)" strokeWidth="1" strokeDasharray="4 4" />
            {/* path */}
            <path d={path} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
            {/* start */}
            <circle cx={points[0]?.x ?? 30} cy={points[0]?.y ?? groundY} r="4" fill="var(--accent)" />
            {/* apex */}
            <circle cx={apexX} cy={apexY} r="4" fill="var(--accent-strong)" />
            {/* landing */}
            <circle cx={landingX} cy={groundY} r="4" fill="var(--accent)" />
            {/* labels */}
            <text x={apexX + 6} y={apexY - 8} className="text-xs" fill="var(--text-muted)" fontFamily="var(--font-body), sans-serif">peak {result.height.toFixed(1)} m</text>
            <text x={Math.min(landingX - 10, viewW - 90)} y={groundY - 8} className="text-xs" fill="var(--text-muted)" fontFamily="var(--font-body), sans-serif" textAnchor="end">{result.range.toFixed(1)} m</text>
            <text x={viewW - 24} y={groundY + 18} className="text-xs" fill="var(--text-muted)" fontFamily="var(--font-body), sans-serif" textAnchor="end">distance</text>
            <text x="14" y="30" className="text-xs" fill="var(--text-muted)" fontFamily="var(--font-body), sans-serif" transform="rotate(-90 14 30)">height</text>
          </svg>
        </div>
        <p className="mt-3 text-base leading-normal text-text-soft">
          The curve shows the path (ignoring air resistance). The amber point marks the highest point.
        </p>
      </div>

      <div className="rounded-md border border-notice bg-notice px-6 py-4">
        <p className="text-sm font-semibold text-text">Try this</p>
        <p className="mt-1 text-base leading-normal text-text-muted">
          Keep the speed at 25 m/s and compare 30°, 45° and 60°. Which angle gives the longest range? Which gives the greatest height? (In this model, 45° gives the maximum range.)
        </p>
      </div>
    </div>
  );
}

function Reading({ label, value, unit, note }: { label: string; value: string; unit: string; note: string }) {
  return (
    <div className="rounded-md border border-line bg-surface-alt p-4">
      <p className="text-xs font-semibold text-text-soft">{label}</p>
      <p className="mt-2 flex items-baseline gap-1">
        <span className="font-sans text-2xl font-semibold text-text tabular-nums">{value}</span>
        <span className="text-base text-text-muted">{unit}</span>
      </p>
      <p className="mt-1 text-sm text-text-soft">{note}</p>
    </div>
  );
}
