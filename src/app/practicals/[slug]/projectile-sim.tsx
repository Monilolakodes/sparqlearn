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
      <div className="rounded-[8px] border border-line-strong bg-white p-5 sm:p-6">
        <p className="text-[0.875rem] font-medium text-ink">Launch controls</p>
        <p className="mt-1 text-[0.875rem] leading-[1.65] text-ink-muted">
          Change the angle and speed, then watch the path of the projectile.
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="angle" className="text-[0.875rem] font-medium text-ink">Launch angle</label>
              <span className="font-mono text-[0.875rem] text-teal tabular-nums">{angle}°</span>
            </div>
            <input
              id="angle"
              type="range"
              min={10}
              max={80}
              step={1}
              value={angle}
              onChange={(e) => setAngle(Number(e.target.value))}
              className="mt-3 w-full accent-[#1f4e4a] h-2 cursor-pointer"
            />
            <div className="mt-1 flex justify-between text-[0.6875rem] text-ink-soft font-mono tabular-nums">
              <span>10°</span><span>80°</span>
            </div>
          </div>
          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="speed" className="text-[0.875rem] font-medium text-ink">Initial speed</label>
              <span className="font-mono text-[0.875rem] text-teal tabular-nums">{speed} m/s</span>
            </div>
            <input
              id="speed"
              type="range"
              min={5}
              max={40}
              step={1}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="mt-3 w-full accent-[#1f4e4a] h-2 cursor-pointer"
            />
            <div className="mt-1 flex justify-between text-[0.6875rem] text-ink-soft font-mono tabular-nums">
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

      <div className="rounded-[8px] border border-line bg-white p-4 sm:p-5">
        <p className="text-[0.875rem] font-medium text-ink mb-3">Flight path</p>
        <div className="w-full overflow-x-auto">
          <svg viewBox={`0 0 ${viewW} ${viewH}`} className="w-full min-w-[320px] h-auto" role="img" aria-label={`Projectile path: range ${result.range.toFixed(1)} metres, max height ${result.height.toFixed(1)} metres`}>
            <rect x="0" y="0" width={viewW} height={viewH} fill="#fbfaf7" rx="4" />
            {/* ground */}
            <line x1="30" y1={groundY} x2={viewW - 20} y2={groundY} stroke="#b8c4c2" strokeWidth="1" />
            {/* y-axis */}
            <line x1="30" y1="20" x2="30" y2={groundY} stroke="#d9deda" strokeWidth="1" />
            {/* apex guide */}
            <line x1={apexX} y1={apexY} x2={apexX} y2={groundY} stroke="#d9deda" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="30" y1={apexY} x2={apexX} y2={apexY} stroke="#d9deda" strokeWidth="1" strokeDasharray="4 4" />
            {/* path */}
            <path d={path} fill="none" stroke="#1f4e4a" strokeWidth="2.5" strokeLinecap="round" />
            {/* start */}
            <circle cx={points[0]?.x ?? 30} cy={points[0]?.y ?? groundY} r="4" fill="#1f4e4a" />
            {/* apex */}
            <circle cx={apexX} cy={apexY} r="4" fill="#c9871a" />
            {/* landing */}
            <circle cx={landingX} cy={groundY} r="4" fill="#1f4e4a" />
            {/* labels */}
            <text x={apexX + 6} y={apexY - 8} fontSize="11" fill="#6a7877" fontFamily="var(--font-dm-sans), sans-serif">peak {result.height.toFixed(1)} m</text>
            <text x={Math.min(landingX - 10, viewW - 90)} y={groundY - 8} fontSize="11" fill="#6a7877" fontFamily="var(--font-dm-sans), sans-serif" textAnchor="end">{result.range.toFixed(1)} m</text>
            <text x={viewW - 24} y={groundY + 18} fontSize="11" fill="#6a7877" fontFamily="var(--font-dm-sans), sans-serif" textAnchor="end">distance</text>
            <text x="14" y="30" fontSize="11" fill="#6a7877" fontFamily="var(--font-dm-sans), sans-serif" transform="rotate(-90 14 30)">height</text>
          </svg>
        </div>
        <p className="mt-3 text-[0.8125rem] leading-[1.65] text-ink-soft">
          The curve shows the path (ignoring air resistance). The amber point marks the highest point.
        </p>
      </div>

      <div className="rounded-[6px] border border-[#ead9a8] bg-amber-soft px-5 py-4">
        <p className="text-[0.875rem] font-medium text-ink">Try this</p>
        <p className="mt-1 text-[0.875rem] leading-[1.7] text-ink-muted">
          Keep the speed at 25 m/s and compare 30°, 45° and 60°. Which angle gives the longest range? Which gives the greatest height? (In this model, 45° gives the maximum range.)
        </p>
      </div>
    </div>
  );
}

function Reading({ label, value, unit, note }: { label: string; value: string; unit: string; note: string }) {
  return (
    <div className="rounded-[6px] border border-line bg-paper-warm p-4">
      <p className="text-[0.75rem] font-medium tracking-[0.02em] text-ink-soft uppercase">{label}</p>
      <p className="mt-2 flex items-baseline gap-1">
        <span className="font-mono text-[1.75rem] font-medium text-ink tabular-nums tracking-[-0.01em]">{value}</span>
        <span className="text-[0.9375rem] text-ink-muted">{unit}</span>
      </p>
      <p className="mt-1 text-[0.8125rem] text-ink-soft">{note}</p>
    </div>
  );
}
