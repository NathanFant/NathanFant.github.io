import ranked from "@/data/projects.json";

type Project = {
  name: string;
  liveUrl?: string;
  demoUrl?: string;
  githubUrl?: string;
  subtitle: string;
  description: string;
  tags: string[];
};

const projects: Project[] = [
  {
    name: "Budget Dashboard",
    demoUrl: "/demo/budget",
    subtitle: "Personal finance · Private",
    description:
      "Pulls my accounts from several banks through the Plaid API and shows them in one place. When a month's spending looked about twice as high as it should, I had Claude audit it. Linking a bank again had duplicated charges, so I had it fixed for good. It has 319 tests. The code and site are private because they hold my real finances.",
    tags: ["Python", "FastAPI", "PostgreSQL", "Plaid API"],
  },
  // Ranked by an AI agent when the public repos change.
  ...(ranked as Project[]),
];

export default function Projects() {
  return (
    <section id="projects" className="section border-t border-border">
      <p className="section-label">{"// projects"}</p>
      <h2 className="section-heading">Things I&apos;ve built</h2>
      <p className="text-muted -mt-6 mb-10 max-w-xl leading-relaxed text-sm">
        I built the recent ones by directing AI coding tools. After my private budget app, my public repos are ranked by an AI agent I set up, which updates this list when they change.
      </p>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((p) => (
          <div key={p.name} className="card flex flex-col">
            <h3 className="text-base font-semibold text-text mb-1">{p.name}</h3>
            <p className="font-mono text-xs text-muted mb-3">{p.subtitle}</p>
            <p className="text-sm text-muted leading-relaxed mb-4 flex-1">{p.description}</p>
            <p className="flex flex-wrap gap-x-6 gap-y-2 mb-4 font-mono text-sm">
              {(p.demoUrl || p.liveUrl) && (
                <a href={p.demoUrl ?? p.liveUrl} className="link" aria-label={`Try the ${p.name} demo`}>Try the demo &rarr;</a>
              )}
              {p.githubUrl ? (
                <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="link" aria-label={`${p.name} code on GitHub`}>View the code &rarr;</a>
              ) : (
                <span className="text-muted">Private code</span>
              )}
            </p>
            <div className="flex flex-wrap gap-2 mt-auto">
              {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
        <a href="https://github.com/NathanFant?tab=repositories" target="_blank" rel="noopener noreferrer" className="link">All my public repos &rarr;</a>
        <a href="https://github.com/NathanFant/NathanFant.github.io" target="_blank" rel="noopener noreferrer" className="link">This site&apos;s code &rarr;</a>
      </p>
    </section>
  );
}
