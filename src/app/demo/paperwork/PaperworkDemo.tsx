"use client";

import { useState } from "react";
import { answer, FILES, total, type Answer } from "./jobs";

const money = (cents: number) => (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
const EXAMPLES = [
  "I need a receipt for Rivera, driveway job",
  "Quote for Chen, flowerbeds",
  "I need an invoice for Rivera",
];
const COPY = {
  quote: { intro: "Here is the quote for the work we talked about:", total: "Total", end: "Reply to this email if you'd like to get it scheduled." },
  invoice: { intro: "Here is the invoice for your job:", total: "Amount due", end: "Reply to this email if you have any questions." },
  receipt: { intro: "Thank you for your payment. Here is your receipt:", total: "Paid", end: "Thanks again for your business." },
};

export default function PaperworkDemo() {
  const [text, setText] = useState(EXAMPLES[0]);
  const [result, setResult] = useState<Answer | null>(null);
  const run = (t: string) => { setText(t); setResult(answer(t)); };

  return (
    <div className="space-y-8">
      <div className="card">
        <h2 className="text-lg font-semibold text-text mb-1">1. The job files already exist</h2>
        <p className="text-sm text-muted mb-4">Each one was built when the job was priced.</p>
        <ul className="grid gap-3 sm:grid-cols-3">
          {FILES.map((f) => {
            const used = result?.ok && result.file === f;
            return (
              <li key={f.customer + f.job} className={`rounded-md border p-3 text-sm ${used ? "border-accent" : "border-border"}`}>
                <span className="block font-semibold text-text">{f.customer}</span>
                <span className="block text-muted">{f.job}</span>
                <span className="block font-mono text-xs text-muted mt-1">{money(total(f))}{used && " · used below"}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-text mb-4">2. Ask for what you need</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {EXAMPLES.map((e) => (
            <button key={e} onClick={() => run(e)} className="text-left text-sm px-3 py-2 rounded-md border border-border text-muted hover:border-accent transition-colors">{e}</button>
          ))}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); run(text); }} className="flex flex-col sm:flex-row gap-2">
          <input aria-label="Your request" maxLength={200} value={text} onChange={(e) => { setText(e.target.value); setResult(null); }} className="flex-1 rounded-md border border-border bg-bg px-3 py-2 text-sm text-text" />
          <button className="px-4 py-2 rounded-md border border-accent text-accent font-mono text-sm hover:bg-accent/10 transition-colors">Send</button>
        </form>
      </div>

      <div aria-live="polite">
        {result && (
          <div className="card">
            <h2 className="text-lg font-semibold text-text mb-4">{result.ok ? "3. The email is ready" : "3. It asks instead of guessing"}</h2>
            {result.ok ? <Email result={result} /> : <p className="text-sm text-text">{result.ask}</p>}
          </div>
        )}
      </div>
    </div>
  );
}

function Email({ result: { kind, file } }: { result: Extract<Answer, { ok: true }> }) {
  const c = COPY[kind];
  return (
    <div className="rounded-md border border-border bg-bg p-4 text-sm text-text leading-relaxed">
      <p className="font-mono text-xs text-muted mb-3">Draft · Subject: Your {kind} for {file.job.toLowerCase()}</p>
      <p className="mb-3">Hi {file.customer} family,</p>
      <p className="mb-3">{c.intro}</p>
      <ul className="mb-3 list-disc pl-5">{file.lines.map(([label, cents]) => <li key={label}>{label}: {money(cents)}</li>)}</ul>
      <p className="font-semibold mb-3">{c.total}: {money(total(file))}</p>
      <p>{c.end}</p>
    </div>
  );
}
