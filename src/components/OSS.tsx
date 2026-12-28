const contributions = [
  {
    repo: "Cosmos",
    url: "https://github.com/Cosmos-Find-me/cosmos-find-me",
    linkText: "View the repo",
    period: "2026",
    description: "Career exploration platform · Next.js 15 / TypeScript / Supabase",
    bullets: [
      "Cut the pre-commit hook from several minutes to about 1.5 seconds by checking only staged files. The full suite moved to CI",
      "Automated test user setup with one SQL migration, replacing manual steps in the Supabase dashboard",
      "Replaced raw database errors at login with messages a user can act on",
    ],
    tags: ["Next.js 15", "TypeScript", "Supabase", "GitHub Actions"],
  },
  {
    repo: "OpenClaw",
    url: "https://github.com/openclaw/openclaw/pulls?q=is%3Apr+author%3ANathanFant",
    linkText: "View my pull requests",
    period: "Feb 2026",
    description: "Personal AI assistant · TypeScript / Node.js",
    bullets: [
      "Diagnosed four bugs and submitted a pull request with tests for each: a flaky Windows test, a false gateway conflict warning, wrong console timestamps, and a file left behind by the macOS uninstall",
    ],
    tags: ["TypeScript", "Node.js", "Vitest"],
  },
];

export default function OSS() {
  return (
    <section id="oss" className="section border-t border-border">
      <p className="section-label">{"// open source"}</p>
      <h2 className="section-heading">Open source work</h2>
      <p className="text-muted -mt-6 mb-10 max-w-xl leading-relaxed text-sm">
        Work in codebases other people run and review.
      </p>
      <div className="space-y-8">
        {contributions.map((c) => (
          <div key={c.repo} className="card">
            <div className="flex items-start justify-between gap-4 mb-1">
              <h3 className="text-lg font-semibold text-text">{c.repo}</h3>
              <span className="font-mono text-xs text-muted whitespace-nowrap pt-1">{c.period}</span>
            </div>
            <p className="font-mono text-xs text-muted mb-4">{c.description}</p>
            <a href={c.url} target="_blank" rel="noopener" className="link inline-block font-mono text-sm mb-4">{c.linkText} &rarr;</a>
            <ul className="space-y-2 mb-5">
              {c.bullets.map((b, i) => (
                <li key={i} className="flex gap-3 text-sm text-muted leading-relaxed">
                  <span className="text-green mt-0.5 shrink-0" aria-hidden="true">▸</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2">
              {c.tags.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
