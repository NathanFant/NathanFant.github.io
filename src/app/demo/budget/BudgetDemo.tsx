"use client";

import { useState } from "react";
import { charges, counted, spent, TRUE_TOTAL, type Rule } from "./rules";

const money = (cents: number) => (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
const RULES: { id: Rule; label: string; note: string }[] = [
  { id: "id", label: "Match by ID", note: "The bank connection gives every charge an ID. After linking again, the same charge has two different IDs, so nothing gets caught." },
  { id: "lookalike", label: "Remove lookalikes", note: "This removes anything with the same day, store and amount. It catches the copies, but it also deletes the second coffee, which was a real purchase." },
  { id: "link", label: "Compare the links", note: "A charge only counts as a copy if it came in through both links. Two coffees on one link are both real, so they stay." },
];

export default function BudgetDemo() {
  const [relinked, setRelinked] = useState(false);
  const [rule, setRule] = useState<Rule>("id");
  const rows = charges(relinked);
  const keep = counted(rows, rule);
  const total = spent(rows, rule);
  const off = total - TRUE_TOTAL;

  return (
    <div className="space-y-8">
      <div className="card" aria-live="polite">
        <h2 className="text-lg font-semibold text-text mb-2">Spent this month</h2>
        <p className="text-4xl font-semibold text-text">{money(total)}</p>
        <p className={`text-sm mt-2 ${off ? "text-text font-semibold" : "text-green"}`}>
          {off === 0 ? "Correct" : off > 0 ? `${money(off)} too high` : `${money(-off)} too low`}
        </p>
        <button onClick={() => { setRelinked(!relinked); setRule("id"); }} className="mt-5 px-4 py-2 rounded-md border border-accent text-accent font-mono text-sm hover:bg-accent/10 transition-colors">
          {relinked ? "Start over" : "Link the same bank again"}
        </button>
      </div>

      {relinked && (
        <div className="card">
          <h2 className="text-lg font-semibold text-text mb-4">Pick a fix</h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {RULES.map((r) => (
              <button key={r.id} onClick={() => setRule(r.id)} aria-pressed={rule === r.id} className={`font-mono text-sm px-3 py-2 rounded-md border transition-colors ${rule === r.id ? "border-accent text-accent" : "border-border text-muted hover:border-accent"}`}>{r.label}</button>
            ))}
          </div>
          <p className="text-sm text-muted leading-relaxed">{RULES.find((r) => r.id === rule)!.note}</p>
        </div>
      )}

      <div className="card">
        <h2 className="text-lg font-semibold text-text mb-4">Charges</h2>
        <table className="w-full text-sm text-left">
          <thead className="font-mono text-xs text-muted"><tr>{["Day", "Store", "Amount", "ID"].map((h) => <th key={h} className="py-2 pr-3 font-normal">{h}</th>)}</tr></thead>
          <tbody>
            {rows.map((r) => {
              const on = keep.has(r.id);
              return (
                <tr key={r.id} className={`border-t border-border ${on ? "text-text" : "text-muted line-through"}`}>
                  <td className="py-2 pr-3">{r.day}</td>
                  <td className="py-2 pr-3">{r.name}{!on && <span className="sr-only"> (not counted)</span>}</td>
                  <td className="py-2 pr-3">{money(r.cents)}</td>
                  <td className="py-2 font-mono text-xs">{r.id}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
