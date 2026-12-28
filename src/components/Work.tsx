const systems = [
  {
    name: "AI lead agent",
    demos: [["Try the demo", "/demo/lead-agent"]],
    status: "Went live December 2026",
    description: "Turns each new lead into a priced briefing in Discord, where my teammate and I worked.",
    bullets: [
      "Looks up the lot in state parcel records, works out drive time and fuel, and runs our pricing engine for an estimate",
      "The model never does the math. Prices and distances come from code it calls, and tests check the pricing code",
      "When the customer leaves something out, it says what's missing and what to ask them",
    ],
    tags: ["TypeScript", "Claude API", "Tool calling", "Discord API", "Vercel"],
  },
  {
    name: "Pricing and operations",
    demos: [["Try phone pricing", "/demo/phone-pricing"], ["Try the paperwork", "/demo/paperwork"], ["Try supply receipts", "/demo/receipts"]],
    status: "Jan 2026 – Dec 2026",
    description: "The tools behind quoting and paperwork for a 2-person crew that served 30+ customers in 2026.",
    bullets: [
      "Pricing on site: I gave Claude measurements from my phone, it ran the pricing engine remotely and sent back a price",
      "Website estimate requests become structured leads and draft replies. A person reviews every draft before it goes out",
      "Receipt photos are read and the arithmetic is checked. Claude helps match them to jobs, and unclear ones wait for me",
    ],
    tags: ["Python", "Claude API", "Linux", "systemd"],
  },
];

export default function Work() {
  return (
    <section id="work" className="section border-t border-border">
      <p className="section-label">{"// work"}</p>
      <h2 className="section-heading">Terrabyte</h2>
      <p className="text-muted -mt-6 mb-10 max-w-xl leading-relaxed text-sm">
        I founded and ran Terrabyte from January to December 2026. It was a services company, and I designed the
        business-systems and automation platform behind it. I made the product decisions and directed AI coding tools
        to build the software. The public code is a cleaned copy, with no customer data and made-up cost numbers.
      </p>
      <p className="-mt-6 mb-10">
        <a href="https://github.com/NathanFant/terrabyte-code" target="_blank" rel="noopener noreferrer" className="link font-mono text-sm">View the Terrabyte code &rarr;</a>
      </p>
      <div className="space-y-8">
        {systems.map((s) => (
          <div key={s.name} className="card">
            <div className="flex flex-col gap-1 mb-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <h3 className="text-lg font-semibold text-text">{s.name}</h3>
              <span className="font-mono text-xs text-muted sm:whitespace-nowrap sm:pt-1">{s.status}</span>
            </div>
            <p className="text-sm text-muted leading-relaxed mb-4">{s.description}</p>
            <p className="flex flex-wrap gap-x-6 gap-y-2 mb-4">
              {s.demos.map(([label, href]) => (
                <a key={href} href={href} className="link font-mono text-sm">{label} &rarr;</a>
              ))}
            </p>
            <ul className="space-y-2 mb-5">
              {s.bullets.map((b) => (
                <li key={b} className="flex gap-3 text-sm text-muted leading-relaxed">
                  <span className="text-green mt-0.5 shrink-0" aria-hidden="true">▸</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2">
              {s.tags.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
