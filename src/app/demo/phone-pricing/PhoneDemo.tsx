"use client";

import { useState } from "react";
import { PHOTOS, quote, type Photo } from "./quote";

const money = (cents: number) => (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
const clamp = (v: string) => Math.min(Math.max(Math.round(Number(v)) || 1, 1), 200);

export default function PhoneDemo() {
  const [photos, setPhotos] = useState<Photo[]>(PHOTOS);
  const [picked, setPicked] = useState<string[]>(["drive", "walk"]);
  const [sent, setSent] = useState<Photo[] | null>(null);
  const [kind, setKind] = useState<"quote" | "invoice">("quote");

  const edit = (id: string, change: Partial<Photo>) => {
    setPhotos(photos.map((p) => (p.id === id ? { ...p, ...change } : p)));
    setSent(null);
  };
  const toggle = (id: string) => {
    setPicked(picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id]);
    setSent(null);
  };
  const q = sent && quote(sent);

  return (
    <div className="space-y-8">
      <div className="card">
        <h2 className="text-lg font-semibold text-text mb-1">1. Measure the job</h2>
        <p className="text-sm text-muted mb-5">Pick the photos to send. You can change the measurements.</p>
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
          {photos.map((p) => {
            const on = picked.includes(p.id);
            return (
              <div key={p.id} className={`rounded-lg border p-3 ${on ? "border-accent" : "border-border"}`}>
                <button onClick={() => toggle(p.id)} aria-pressed={on} className="block w-full text-left">
                  <Sketch photo={p} />
                  <span className={`mt-2 block font-mono text-sm ${on ? "text-accent" : "text-muted"}`}>{on ? "✓ " : "+ "}{p.label}</span>
                </button>
                <div className="mt-2 flex items-center gap-2 text-xs text-muted">
                  <Num label={`${p.label} length in feet`} value={p.length} onChange={(v) => edit(p.id, { length: v })} />
                  {p.width !== null && <>×<Num label={`${p.label} ${p.job === "siding" ? "height" : "width"} in feet`} value={p.width} onChange={(v) => edit(p.id, { width: v })} /></>}
                  ft
                </div>
              </div>
            );
          })}
        </div>
        <button
          disabled={!picked.length}
          onClick={() => setSent(photos.filter((p) => picked.includes(p.id)))}
          className="mt-6 px-4 py-2 rounded-md border border-accent text-accent font-mono text-sm hover:bg-accent/10 transition-colors disabled:opacity-40"
        >
          Send to Claude
        </button>
      </div>

      {sent && q && (
        <>
          <div className="card" aria-live="polite">
            <h2 className="text-lg font-semibold text-text mb-4">2. Get the price back</h2>
            <div className="ml-auto max-w-md rounded-lg bg-accent/10 p-4 text-sm text-text mb-4">
              I&apos;m at the sample job. Here {sent.length === 1 ? "is a photo" : `are ${sent.length} photos`} with the measurements. What&apos;s the total?
            </div>
            <div className="max-w-md rounded-lg border border-border p-4 text-sm text-text">
              <p className="mb-2">The total is <strong>{money(q.cents)}</strong>. The email is ready to review.</p>
              <ul className="text-muted space-y-1">
                {q.lines.map((l) => <li key={l.label}>{l.label}, {l.detail}: {money(l.cents)}</li>)}
              </ul>
            </div>
          </div>
          <div className="card">
            <h2 className="text-lg font-semibold text-text mb-4">3. The email is already written</h2>
            <div className="flex gap-2 mb-4">
              {(["quote", "invoice"] as const).map((k) => (
                <button key={k} onClick={() => setKind(k)} aria-pressed={kind === k} className={`font-mono text-sm px-3 py-2 rounded-md border ${kind === k ? "border-accent text-accent" : "border-border text-muted"}`}>
                  {k === "quote" ? "Quote" : "Invoice"}
                </button>
              ))}
            </div>
            <div className="rounded-md border border-border bg-bg p-4 text-sm text-text leading-relaxed">
              <p className="font-mono text-xs text-muted mb-3">Draft · Subject: Your {kind} for the sample job</p>
              <p className="mb-3">Hi there,</p>
              <p className="mb-3">{kind === "quote" ? "Thanks for having me out today. Here is the quote for the work we talked about:" : "Thanks for your business. Here is the invoice for the finished work:"}</p>
              <ul className="mb-3 list-disc pl-5">
                {q.lines.map((l) => <li key={l.label}>{l.label} ({l.detail}): {money(l.cents)}</li>)}
              </ul>
              <p className="font-semibold mb-3">{kind === "quote" ? "Total" : "Amount due"}: {money(q.cents)}</p>
              <p>{kind === "quote" ? "Reply to this email if you'd like to get it scheduled." : "Reply to this email if you have any questions."}</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function Num({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return <input aria-label={label} type="number" min={1} max={200} value={value} onChange={(e) => onChange(clamp(e.target.value))} className="w-16 rounded border border-border bg-bg px-2 py-1 text-sm text-text" />;
}

/** Stands in for a photo with the measurements written on it. */
function Sketch({ photo: p }: { photo: Photo }) {
  return (
    <svg viewBox="0 0 220 110" className="w-full rounded bg-bg" role="img" aria-label={`Sketch of ${p.label.toLowerCase()}, ${p.length}${p.width === null ? "" : ` by ${p.width}`} feet`}>
      <rect x="45" y={p.width === null ? 50 : 22} width="150" height={p.width === null ? 8 : 55} rx="2" className="fill-muted/20 stroke-muted" />
      <text x="120" y="98" textAnchor="middle" className="fill-accent font-mono" fontSize="13">{p.length} ft</text>
      {p.width !== null && <text x="22" y="54" textAnchor="middle" className="fill-accent font-mono" fontSize="13">{p.width} ft</text>}
    </svg>
  );
}
