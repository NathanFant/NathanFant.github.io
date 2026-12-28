import type { Metadata } from "next";
import ReceiptDemo from "./ReceiptDemo";

export const metadata: Metadata = {
  title: "Supply receipts demo | Nathan Fant",
  description: "Try a small version of how Nathan Fant sorted supply receipts by job, with made-up jobs and prices.",
};

export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-14">
      <a href="/#work" className="link font-mono text-sm">&larr; back to portfolio</a>
      <h1 className="text-3xl font-semibold text-text mt-8 mb-3">Supply receipts</h1>
      <p className="text-muted leading-relaxed mb-4 max-w-xl">
        After buying supplies, I emailed a photo of the receipt. A timer checked for new ones, code read them, and Claude
        matched them to jobs by timing and what was bought. If it wasn&apos;t clear, it asked me when I got home.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-10 max-w-xl border-l-2 border-border pl-4">
        This is a demo. The jobs, stores and prices are made up. It uses simple matching rules in your browser, where the
        real one read photos and used Claude to help match them.
      </p>
      <ReceiptDemo />
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-text mb-4">Why it works this way</h2>
        <ul className="space-y-3 text-sm text-muted leading-relaxed list-disc pl-5">
          <li><strong className="text-text">Email was the easiest way in.</strong> I could send a photo from the store and get back to work.</li>
          <li><strong className="text-text">The math gets checked.</strong> If the numbers don&apos;t add up, the photo was probably misread, so a person looks at it.</li>
          <li><strong className="text-text">Asking beats guessing.</strong> A receipt on the wrong job makes one job look too cheap and another too expensive.</li>
        </ul>
      </section>
    </main>
  );
}
