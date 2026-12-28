const groups = [
  {
    label: "AI",
    items: ["Claude API agents", "Tool calling", "Output validation", "AI-directed development (Claude Code)"],
  },
  {
    label: "Automation",
    items: ["Workflow automation", "REST APIs", "Webhooks", "Discord API", "Plaid API"],
  },
  {
    label: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL"],
  },
  {
    label: "Apps & data",
    items: ["FastAPI", "PostgreSQL", "Next.js", "React"],
  },
  {
    label: "Tools",
    items: ["Git", "GitHub Actions", "Docker"],
  },
  {
    label: "Familiar",
    items: ["MCP servers", "Supabase", "Vitest", "Playwright", "Vercel", "Linux"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section border-t border-border">
      <p className="section-label">{"// skills"}</p>
      <h2 className="section-heading">Stack</h2>
      <div className="space-y-6">
        {groups.map((g) => (
          <div key={g.label} className="flex flex-col gap-2 sm:flex-row sm:gap-6 sm:items-baseline">
            <span className="font-mono text-xs text-muted w-24 shrink-0">{g.label}</span>
            <div className="flex flex-wrap gap-2">
              {g.items.map((item) => <span key={item} className="tag">{item}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
