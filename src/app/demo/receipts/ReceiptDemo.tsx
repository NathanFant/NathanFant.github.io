"use client";

import { useState } from "react";
import { check, JOBS, RECEIPTS, type Receipt } from "./match";

const money = (cents: number) => (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

export default function ReceiptDemo() {
  const [r, setR] = useState<Receipt>(RECEIPTS[0]);
  const [answered, setAnswered] = useState<string | null>(null);
  const pick = (next: Receipt) => { setR(next); setAnswered(null); };
  const c = check(r);

  return (
    <div className="space-y-8">
      <div className="card">
        <h2 className="text-lg font-semibold text-text mb-4">1. A receipt comes in by email</h2>
        <div className="flex flex-wrap gap-2 mb-5">
          {RECEIPTS.map((x) => (
            <button key={x.id} onClick={() => pick(x)} aria-pressed={r.id === x.id} className={`font-mono text-sm px-3 py-2 rounded-md border transition-colors ${r.id === x.id ? "border-accent text-accent" : "border-border text-muted hover:border-accent"}`}>{x.label}</button>
          ))}
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-md border border-border bg-bg p-4 font-mono text-sm text-text">
            <p className="text-center">{r.store}</p>
            <p className="text-center text-xs text-muted mb-3">Day {r.day}</p>
            {[...r.items, ["tax", r.tax] as [string, number]].map(([label, cents]) => <p key={label} className="flex justify-between"><span>{label}</span><span>{money(cents)}</span></p>)}
            <p className="flex justify-between border-t border-border mt-2 pt-2 font-semibold"><span>total</span><span>{money(r.total)}</span></p>
          </div>
          <label className="text-sm text-muted">Bought on day {r.day}
            <input type="range" min={1} max={15} value={r.day} onChange={(e) => pick({ ...r, day: Number(e.target.value) })} className="w-full mt-3" />
            <span className="block text-xs mt-2">Move the day and watch the match change.</span>
          </label>
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-text mb-4">2. Check the math, then look for the job</h2>
        <p className="text-sm text-muted mb-4">
          Items plus tax: {money(c.sum)}. Printed total: {money(r.total)}. <strong className={c.mathOk ? "text-green" : "text-text"}>{c.mathOk ? "They match." : "They don't match."}</strong>
        </p>
        <ul className="space-y-3">
          {c.jobs.map(({ job, inTime, shared, fits }) => (
            <li key={job.name} className={`rounded-md border p-3 text-sm ${fits ? "border-accent" : "border-border"}`}>
              <span className="block font-semibold text-text">{job.name}</span>
              <span className="block text-muted">Timing: days {job.from} to {job.to}, {inTime ? "fits" : "doesn't fit"}</span>
              <span className="block text-muted">Items: {shared.length ? `${shared.join(", ")} ${shared.length === r.items.length ? "fit" : "fit, but not the rest"}` : "none fit"}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="card" aria-live="polite">
        <h2 className="text-lg font-semibold text-text mb-3">{c.filed ? "3. Filed" : "3. Saved for when I get home"}</h2>
        {c.filed ? (
          <p className="text-sm text-text">{money(r.total)} from {r.store} goes to <strong>{c.filed.name}</strong>.</p>
        ) : (
          <>
            <p className="text-sm text-text mb-4">{c.question}</p>
            {c.mathOk && (
              <div className="flex flex-wrap gap-2">
                {JOBS.map((j) => <button key={j.name} onClick={() => setAnswered(j.name)} aria-pressed={answered === j.name} className={`text-sm px-3 py-2 rounded-md border ${answered === j.name ? "border-accent text-accent" : "border-border text-muted hover:border-accent"}`}>{j.name}</button>)}
              </div>
            )}
            {answered && <p className="text-sm text-text mt-4">Filed to <strong>{answered}</strong>.</p>}
          </>
        )}
      </div>
    </div>
  );
}
