"use client";

import { useState } from "react";

const VIEWS = [["classic", "Classic view"], ["printout", "Receipt view"]] as const;

export default function AppFrame() {
  const [view, setView] = useState<"classic" | "printout">("printout");
  const [bug, setBug] = useState(false);
  const src = `/demo/budget-app/index.html?ui=${view}${bug ? "&bug=1" : ""}`;
  const button = (on: boolean) =>
    `font-mono text-sm px-3 py-2 rounded-md border transition-colors ${on ? "border-accent text-accent" : "border-border text-muted hover:border-accent"}`;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {VIEWS.map(([id, label]) => (
          <button key={id} onClick={() => setView(id)} aria-pressed={view === id} className={button(view === id)}>{label}</button>
        ))}
        <button onClick={() => setBug(!bug)} aria-pressed={bug} className={`${button(bug)} sm:ml-auto`}>
          {bug ? "Showing the bug" : "Bring back the bug"}
        </button>
      </div>
      <iframe key={src} src={src} title="Budget Dashboard with made-up accounts" className="w-full h-[85vh] min-h-[600px] rounded-lg border border-border bg-surface" />
      <p className="mt-3 text-sm text-muted">
        <a href={src} target="_blank" rel="noopener noreferrer" className="link">Open it full screen</a>. If you press Lock, any PIN opens it again.
      </p>
    </div>
  );
}
