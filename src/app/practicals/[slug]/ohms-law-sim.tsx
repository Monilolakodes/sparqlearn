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
      <div className="rounded-[6px] border border-line-strong bg-white p-5 sm:p-6">
        <p className="text-[0.875rem] font-medium text-ink">Circuit controls</p>
        <p className="mt-1 text-[0.875rem] leading-[1.65] text-ink-muted">
          Adjust the voltage and resistance. The current updates using <span className="font-mono text-[0.8125rem]">I = V / R</span>.
        </p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="voltage" className="text-[0.875rem] font-medium text-ink">Voltage (V)</label>
              <span className="font-mono text-[0.875rem] text-teal tabular-nums">{voltage.toFixed(1)} V</span>
            </div>
            <input
              id="voltage"
              type="range"
              min={1}
              max={12}
              step={0.5}
              value={voltage}
              onChange={(e) => setVoltage(Number(e.target.value))}
              className="mt-3 w-full accent-[#1f4e4a] h-2 cursor-pointer"
            />
            <div className="mt-1 flex justify-between text-[0.6875rem] text-ink-soft font-mono tabular-nums">
              <span>1 V</span><span>12 V</span>
            </div>
          </div>
          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="resistance" className="text-[0.875rem] font-medium text-ink">Resistance (R)</label>
              <span className="font-mono text-[0.875rem] text-teal tabular-nums">{resistance.toFixed(1)} Ω</span>
            </div>
            <input
              id="resistance"
              type="range"
              min={1}
              max={20}
              step={0.5}
              value={resistance}
              onChange={(e) => setResistance(Number(e.target.value))}
              className="mt-3 w-full accent-[#1f4e4a] h-2 cursor-pointer"
            />
            <div className="mt-1 flex justify-between text-[0.6875rem] text-ink-soft font-mono tabular-nums">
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
      <div className="rounded-[6px] border border-line bg-paper-warm p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-[0.875rem] font-medium text-ink">Current flow</p>
          <p className="font-mono text-[0.8125rem] text-ink-muted tabular-nums">I = {voltage.toFixed(1)} / {resistance.toFixed(1)} = {current.toFixed(2)} A</p>
        </div>
        <div className="mt-4 h-10 w-full rounded-[3px] border border-line bg-white overflow-hidden">
          <div
            className="h-full bg-teal transition-[width] duration-200 ease-out"
            style={{ width: `${pct}%` }}
            aria-hidden="true"
          />
        </div>
        <div className="mt-2 flex justify-between text-[0.6875rem] text-ink-soft font-mono tabular-nums">
          <span>0 A</span><span>{maxCurrent} A (scale)</span>
        </div>
        <p className="mt-4 text-[0.875rem] leading-[1.7] text-ink-muted">
          {current > 8
            ? "The current is high. In a real circuit this could overheat the components — which is why resistance matters."
            : current < 1
            ? "The current is low. A large resistance is limiting the flow."
            : "The current is in a moderate range. Try doubling the voltage, or doubling the resistance, and notice what changes."}
        </p>
      </div>

      {/* Observation table */}
      <div className="rounded-[6px] border border-line bg-white p-5 sm:p-6">
        <p className="text-[0.875rem] font-medium text-ink">What to notice</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-[0.875rem] text-left border-collapse min-w-[320px]">
            <thead>
              <tr className="border-b border-line">
                <th className="py-2 pr-4 font-medium text-ink">Quantity</th>
                <th className="py-2 pr-4 font-medium text-ink">Value</th>
                <th className="py-2 font-medium text-ink">Relationship</th>
              </tr>
            </thead>
            <tbody className="text-ink-muted">
              <tr className="border-b border-line">
                <td className="py-2.5 pr-4">Current (I)</td>
                <td className="py-2.5 pr-4 font-mono tabular-nums text-ink">{current.toFixed(2)} A</td>
                <td className="py-2.5">V ÷ R</td>
              </tr>
              <tr className="border-b border-line">
                <td className="py-2.5 pr-4">Power (P)</td>
                <td className="py-2.5 pr-4 font-mono tabular-nums text-ink">{power.toFixed(2)} W</td>
                <td className="py-2.5">V × I</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4">If R doubles</td>
                <td className="py-2.5 pr-4 font-mono tabular-nums text-ink">{(voltage / (resistance * 2)).toFixed(2)} A</td>
                <td className="py-2.5">Current halves (V constant)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-[6px] border border-[#ead9a8] bg-amber-soft px-5 py-4">
        <p className="text-[0.875rem] font-medium text-ink">Try this</p>
        <p className="mt-1 text-[0.875rem] leading-[1.7] text-ink-muted">
          Set voltage to 12 V and resistance to 4 Ω. Note the current. Now double the resistance to 8 Ω. What happened to the current? This is Ohm’s law in action.
        </p>
      </div>
    </div>
  );
}

function Reading({ label, value, unit, note, highlight }: { label: string; value: string; unit: string; note: string; highlight?: boolean }) {
  return (
    <div className={`rounded-[6px] border p-4 ${highlight ? "border-[#b9d7cb] bg-success-soft" : "border-line bg-white"}`}>
      <p className="text-[0.75rem] font-medium tracking-[0.02em] text-ink-soft uppercase">{label}</p>
      <p className="mt-2 flex items-baseline gap-1">
        <span className="font-mono text-[1.75rem] font-medium text-ink tabular-nums tracking-[-0.01em]">{value}</span>
        <span className="text-[0.9375rem] text-ink-muted">{unit}</span>
      </p>
      <p className="mt-1 text-[0.8125rem] text-ink-soft">{note}</p>
    </div>
  );
}
