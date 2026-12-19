"use client";

import { useState } from "react";

export function OhmsLawSim() {
  const [voltage, setVoltage] = useState(6);
  const [resistance, setResistance] = useState(3);
  const current = voltage / resistance;
  const power = voltage * current;

  // For the visual: scale current to a bar width (max ~10A in our range)
  const maxCurrent = 12;
  const pct = Math.min((current / maxCurrent) * 100, 100);

  return (
    <div className="space-y-6">
      <div className="rounded-md border border-line-strong bg-surface p-6 sm:p-6">
        <p className="text-sm font-semibold text-text">Circuit controls</p>
        <p className="mt-1 text-base leading-normal text-text-muted">
          Adjust the voltage and resistance. The current updates using <span className="font-sans text-sm">I = V / R</span>.
        </p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="voltage" className="text-sm font-semibold text-text">Voltage (V)</label>
              <span className="font-sans text-sm text-accent tabular-nums">{voltage.toFixed(1)} V</span>
            </div>
            <input
              id="voltage"
              type="range"
              min={1}
              max={12}
              step={0.5}
              value={voltage}
              onChange={(e) => setVoltage(Number(e.target.value))}
              className="mt-3 w-full accent-accent h-2 cursor-pointer"
            />
            <div className="mt-1 flex justify-between text-xs text-text-soft font-sans tabular-nums">
              <span>1 V</span><span>12 V</span>
            </div>
          </div>
          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="resistance" className="text-sm font-semibold text-text">Resistance (R)</label>
              <span className="font-sans text-sm text-accent tabular-nums">{resistance.toFixed(1)} Ω</span>
            </div>
            <input
              id="resistance"
              type="range"
              min={1}
              max={20}
              step={0.5}
              value={resistance}
              onChange={(e) => setResistance(Number(e.target.value))}
              className="mt-3 w-full accent-accent h-2 cursor-pointer"
            />
            <div className="mt-1 flex justify-between text-xs text-text-soft font-sans tabular-nums">
              <span>1 Ω</span><span>20 Ω</span>
            </div>
          </div>
        </div>
      </div>

      {/* Readings */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Reading label="Voltage" value={voltage.toFixed(1)} unit="V" note="The push" />
        <Reading label="Resistance" value={resistance.toFixed(1)} unit="Ω" note="The opposition" />
        <Reading label="Current" value={current.toFixed(2)} unit="A" note="The flow" highlight />
      </div>

      {/* Visual */}
      <div className="rounded-md border border-line bg-surface-alt p-6 sm:p-6">
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-sm font-semibold text-text">Current flow</p>
          <p className="font-sans text-sm text-text-muted tabular-nums">I = {voltage.toFixed(1)} / {resistance.toFixed(1)} = {current.toFixed(2)} A</p>
        </div>
        <div className="mt-4 h-10 w-full rounded-sm border border-line bg-surface overflow-hidden">
          <div
            className="h-full w-full origin-left bg-accent transition-transform duration-200 ease-out"
            style={{ transform: `scaleX(${pct / 100})` }}
            aria-hidden="true"
          />
        </div>
        <div className="mt-2 flex justify-between text-xs text-text-soft font-sans tabular-nums">
          <span>0 A</span><span>{maxCurrent} A (scale)</span>
        </div>
        <p className="mt-4 text-base leading-normal text-text-muted">
          {current > 8
            ? "The current is high. In a real circuit this could overheat the components — which is why resistance matters."
            : current < 1
            ? "The current is low. A large resistance is limiting the flow."
            : "The current is in a moderate range. Try doubling the voltage, or doubling the resistance, and notice what changes."}
        </p>
      </div>

      {/* Observation table */}
      <div className="rounded-md border border-line bg-surface p-6 sm:p-6">
        <p className="text-sm font-semibold text-text">What to notice</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse min-w-[320px]">
            <thead>
              <tr className="border-b border-line">
                <th className="py-2 pr-4 font-semibold text-text">Quantity</th>
                <th className="py-2 pr-4 font-semibold text-text">Value</th>
                <th className="py-2 font-semibold text-text">Relationship</th>
              </tr>
            </thead>
            <tbody className="text-text-muted">
              <tr className="border-b border-line">
                <td className="py-3 pr-4">Current (I)</td>
                <td className="py-3 pr-4 font-sans tabular-nums text-text">{current.toFixed(2)} A</td>
                <td className="py-3">V ÷ R</td>
              </tr>
              <tr className="border-b border-line">
                <td className="py-3 pr-4">Power (P)</td>
                <td className="py-3 pr-4 font-sans tabular-nums text-text">{power.toFixed(2)} W</td>
                <td className="py-3">V × I</td>
              </tr>
              <tr>
                <td className="py-3 pr-4">If R doubles</td>
                <td className="py-3 pr-4 font-sans tabular-nums text-text">{(voltage / (resistance * 2)).toFixed(2)} A</td>
                <td className="py-3">Current halves (V constant)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-md border border-notice bg-notice px-6 py-4">
        <p className="text-sm font-semibold text-text">Try this</p>
        <p className="mt-1 text-base leading-normal text-text-muted">
          Set voltage to 12 V and resistance to 4 Ω. Note the current. Now double the resistance to 8 Ω. What happened to the current? This is Ohm’s law in action.
        </p>
      </div>
    </div>
  );
}

function Reading({ label, value, unit, note, highlight }: { label: string; value: string; unit: string; note: string; highlight?: boolean }) {
  return (
    <div className={`rounded-md border p-4 ${highlight ? "border-success bg-success-soft" : "border-line bg-surface"}`}>
      <p className="text-xs font-semibold text-text-soft">{label}</p>
      <p className="mt-2 flex items-baseline gap-1">
        <span className="font-sans text-2xl font-semibold text-text tabular-nums">{value}</span>
        <span className="text-base text-text-muted">{unit}</span>
      </p>
      <p className="mt-1 text-sm text-text-soft">{note}</p>
    </div>
  );
}
