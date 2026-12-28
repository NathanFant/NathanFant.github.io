import type { Metadata } from "next";
import LeadDemo from "./LeadDemo";

export const metadata: Metadata = {
  title: "AI lead agent demo | Nathan Fant",
  description: "Try a small version of the AI lead agent Nathan Fant designed for his company, with made-up leads and prices.",
};

export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-14">
      <a href="/#work" className="link font-mono text-sm">&larr; back to portfolio</a>
      <h1 className="text-3xl font-semibold text-text mt-8 mb-3">AI lead agent</h1>
      <p className="text-muted leading-relaxed mb-4 max-w-xl">
        New leads came in with very little detail. This agent looked up what it could, priced the job, and told us what
        was missing before anyone picked up the phone.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-10 max-w-xl border-l-2 border-border pl-4">
        This is a demo. The customers, towns, rates and costs are made up, and it runs in your browser without calling
        an AI model. In the real one, Claude decides which functions to call and writes the briefing, and the numbers
        still come from code.
      </p>
      <LeadDemo />
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-text mb-4">Why it works this way</h2>
        <ul className="space-y-3 text-sm text-muted leading-relaxed list-disc pl-5">
          <li><strong className="text-text">The model never does the math.</strong> A wrong price costs real money, so prices and distances come from code that can be tested.</li>
          <li><strong className="text-text">It says what it doesn&apos;t know.</strong> If the size is missing, it prices a few likely sizes and gives you the question to ask.</li>
          <li><strong className="text-text">The lead is saved first.</strong> If a later step fails, the customer isn&apos;t lost.</li>
          <li><strong className="text-text">A person decides.</strong> It never contacts the customer.</li>
        </ul>
      </section>
    </main>
  );
}
