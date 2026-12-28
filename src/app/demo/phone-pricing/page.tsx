import type { Metadata } from "next";
import PhoneDemo from "./PhoneDemo";

export const metadata: Metadata = {
  title: "Pricing from my phone demo | Nathan Fant",
  description: "Try a small version of how Nathan Fant priced jobs on site from his phone, with made-up jobs and prices.",
};

export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-14">
      <a href="/#work" className="link font-mono text-sm">&larr; back to portfolio</a>
      <h1 className="text-3xl font-semibold text-text mt-8 mb-3">Pricing from my phone</h1>
      <p className="text-muted leading-relaxed mb-4 max-w-xl">
        On a job, I sent Claude photos with the measurements. It ran my pricing code and sent back a total I could say
        out loud, with a quote or invoice email ready to go.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-10 max-w-xl border-l-2 border-border pl-4">
        This is a demo. The jobs and rates are made up, the sketches stand in for photos, and it runs in your browser
        without calling an AI model or sending any email.
      </p>
      <PhoneDemo />
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-text mb-4">Why it works this way</h2>
        <ul className="space-y-3 text-sm text-muted leading-relaxed list-disc pl-5">
          <li><strong className="text-text">My phone only had to send a message.</strong> I usually used Claude&apos;s remote control, which let me work with Claude on my PC, where the pricing code was. Later I could also ask our Discord bot.</li>
          <li><strong className="text-text">I set the rules once.</strong> The rates were decided ahead of time, so I didn&apos;t have to make up a number in front of the customer.</li>
          <li><strong className="text-text">The code does the math.</strong> Claude reads the photos and my notes, then passes the measurements to the pricing code.</li>
          <li><strong className="text-text">The paperwork uses the same numbers.</strong> What I said out loud and what landed in the email matched.</li>
        </ul>
      </section>
    </main>
  );
}
