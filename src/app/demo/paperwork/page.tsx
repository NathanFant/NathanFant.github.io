import type { Metadata } from "next";
import PaperworkDemo from "./PaperworkDemo";

export const metadata: Metadata = {
  title: "Customer paperwork demo | Nathan Fant",
  description: "Try a small version of how Nathan Fant handled quotes, invoices and receipts, with made-up customers and prices.",
};

export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-14">
      <a href="/#work" className="link font-mono text-sm">&larr; back to portfolio</a>
      <h1 className="text-3xl font-semibold text-text mt-8 mb-3">Quotes, invoices and receipts</h1>
      <p className="text-muted leading-relaxed mb-4 max-w-xl">
        When a customer needed paperwork, I asked for it in one sentence. The job was already priced and its file was
        already built, so there was nothing to type in again.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-10 max-w-xl border-l-2 border-border pl-4">
        This is a demo. The customers, jobs and prices are made up. It matches simple words in your browser, where the
        real one used Claude to read the request, and it doesn&apos;t send any email.
      </p>
      <PaperworkDemo />
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-text mb-4">Why it works this way</h2>
        <ul className="space-y-3 text-sm text-muted leading-relaxed list-disc pl-5">
          <li><strong className="text-text">One file per job.</strong> The scope, prices and photos lived together, so every document started from the same place.</li>
          <li><strong className="text-text">One system for all three.</strong> Quotes, invoices and receipts worked the same way, so there was only one thing to learn.</li>
        </ul>
      </section>
    </main>
  );
}
