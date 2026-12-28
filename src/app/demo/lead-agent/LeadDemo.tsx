"use client";

import { useEffect, useState } from "react";
import { brief, JOBS, LEADS, type Job, type Lead } from "./engine";

const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
const field = "w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-text";

export default function LeadDemo() {
  const [lead, setLead] = useState<Lead>(LEADS[0]);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step === 0 || step >= 5) return;
    const t = setTimeout(() => setStep(step + 1), 450);
    return () => clearTimeout(t);
  }, [step]);

  const edit = (change: Partial<Lead>) => setLead({ ...lead, ...change });
  const b = brief(lead);
  const unit = JOBS[lead.job].unit;
  const steps = [
    ["save_lead()", "Saved first, so nothing is lost if a later step fails"],
    ["lookup_parcel()", lead.lotAcres === null ? "No confident match, so it says so instead of guessing" : `${lead.lotAcres} acre lot`],
    ["drive_from_home()", `${lead.miles} miles each way`],
    ["price_job()", lead.size === null ? "No size given, so it prices three" : `${lead.size.toLocaleString("en-US")} ${unit}`],
  ];

  return (
    <div className="space-y-8">
      <div className="card">
        <h2 className="text-lg font-semibold text-text mb-4">1. Pick a lead</h2>
        <div className="flex flex-wrap gap-2 mb-5">
          {LEADS.map((l, i) => (
            <button
              key={l.id}
              onClick={() => { setLead(l); setStep(0); }}
              aria-pressed={lead.id === l.id}
              className={`font-mono text-sm px-3 py-2 rounded-md border transition-colors ${lead.id === l.id ? "border-accent text-accent" : "border-border text-muted hover:border-accent"}`}
            >
              {["Clear request", "Missing details", "Bad fit"][i]}
            </button>
          ))}
        </div>
        <blockquote className="border-l-2 border-accent pl-4 text-sm text-text mb-1">&ldquo;{lead.message}&rdquo;</blockquote>
        <p className="font-mono text-xs text-muted mb-5 pl-4">{lead.name}, {lead.town}</p>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="text-xs text-muted">Job
            <select className={`${field} mt-1`} value={lead.job} onChange={(e) => edit({ job: e.target.value as Job })}>
              {Object.entries(JOBS).map(([k, j]) => <option key={k} value={k}>{j.label}</option>)}
            </select>
          </label>
          <label className="text-xs text-muted">Size in {unit} (blank = not given)
            <input className={`${field} mt-1`} type="number" min={1} max={20000} value={lead.size ?? ""} onChange={(e) => edit({ size: Number(e.target.value) > 0 ? Math.min(Number(e.target.value), 20000) : null })} />
          </label>
          <label className="text-xs text-muted">Miles away: {lead.miles}
            <input className="mt-3 w-full" type="range" min={1} max={60} value={lead.miles} onChange={(e) => edit({ miles: Number(e.target.value) })} />
          </label>
        </div>
        <button onClick={() => setStep(1)} className="mt-6 px-4 py-2 rounded-md border border-accent text-accent font-mono text-sm hover:bg-accent/10 transition-colors">
          {step ? "Run again" : "Run the agent"}
        </button>
      </div>

      {step > 0 && (
        <div className="card">
          <h2 className="text-lg font-semibold text-text mb-4">2. It calls code for every fact</h2>
          <ol className="space-y-3">
            {steps.slice(0, step).map(([name, result]) => (
              <li key={name} className="flex flex-col sm:flex-row sm:gap-4 text-sm">
                <code className="font-mono text-green sm:w-44 shrink-0">{name}</code>
                <span className="text-muted">{result}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {step >= 5 && (
        <div className="card" aria-live="polite">
          <h2 className="text-lg font-semibold text-text mb-4">3. The briefing</h2>
          <div className="overflow-x-auto mb-5">
            <table className="w-full text-sm text-left">
              <thead className="font-mono text-xs text-muted">
                <tr>{["Size", "Quote", "Margin", "Left over", "Crew", "Fuel", "Supplies"].map((h) => <th key={h} className="py-2 pr-4 font-normal">{h}</th>)}</tr>
              </thead>
              <tbody className="text-text">
                {b.quotes.map((q) => (
                  <tr key={q.size} className="border-t border-border">
                    <td className="py-2 pr-4 whitespace-nowrap">{q.size.toLocaleString("en-US")} {unit}</td>
                    <td className="py-2 pr-4 font-semibold">{money(q.total)}</td>
                    <td className={`py-2 pr-4 whitespace-nowrap ${q.passes ? "text-green" : "text-text font-semibold"}`}>{q.margin.toFixed(0)}% {q.passes ? "OK" : "too low"}</td>
                    <td className="py-2 pr-4">{money(q.net)}</td>
                    <td className="py-2 pr-4">{money(q.crew)}</td>
                    <td className="py-2 pr-4">{money(q.fuel)}</td>
                    <td className="py-2 pr-4">{money(q.supplies)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Section title="What's missing" items={b.missing} empty="Nothing. The customer gave enough to quote." />
          <Section title="Watch out for" items={b.risks} empty="Nothing stands out." />
          <p className="text-sm text-text"><span className="font-semibold">Next step:</span> {b.next}</p>
        </div>
      )}
    </div>
  );
}

function Section({ title, items, empty }: { title: string; items: string[]; empty: string }) {
  return (
    <div className="mb-4 text-sm">
      <h3 className="font-semibold text-text mb-1">{title}</h3>
      {items.length ? <ul className="list-disc pl-5 text-muted">{items.map((i) => <li key={i}>{i}</li>)}</ul> : <p className="text-muted">{empty}</p>}
    </div>
  );
}
