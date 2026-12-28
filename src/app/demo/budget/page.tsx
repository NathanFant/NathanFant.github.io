import type { Metadata } from "next";
import AppFrame from "./AppFrame";

export const metadata: Metadata = {
  title: "Budget Dashboard demo | Nathan Fant",
  description: "Use Nathan Fant's budget app with a made-up household: cash runway, spending, bills, debts and net worth.",
};

export default function Page() {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
      <a href="/#projects" className="link font-mono text-sm">&larr; back to portfolio</a>
      <h1 className="text-3xl font-semibold text-text mt-8 mb-3">Budget Dashboard</h1>
      <p className="text-muted leading-relaxed mb-4 max-w-2xl">
        It shows how long my money lasts, what&apos;s coming up, where it went, and what I can afford to pay or spend.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8 max-w-2xl border-l-2 border-border pl-4">
        These are the real app&apos;s screens with a made-up household. There is no bank connection or server behind
        them. The AI answers are written in advance, and your changes disappear when you reload.
      </p>
      <AppFrame />
      <section className="mt-12 max-w-2xl">
        <h2 className="text-xl font-semibold text-text mb-4">Try these</h2>
        <ul className="space-y-3 text-sm text-muted leading-relaxed list-disc pl-5">
          <li>In the receipt view, press a tile and it prints.</li>
          <li>In the classic view, change what an account is for and see how many days of cash are left.</li>
          <li>Work out what can be paid now, or edit the budget.</li>
        </ul>
        <h2 className="text-xl font-semibold text-text mt-10 mb-4">The bug I caught</h2>
        <p className="text-sm text-muted leading-relaxed mb-3">
          One month the app said I had spent about twice what I expected. I knew I hadn&apos;t made or spent that much, so
          I had Claude audit the data. Linking a bank a second time had brought the same charges in again under new IDs.
        </p>
        <p className="text-sm text-muted leading-relaxed">
          I told Claude to fix it so it wouldn&apos;t happen to anyone else using the app. Claude found the cause and wrote
          the fix and its tests. Press &ldquo;Bring back the bug&rdquo; above to see what it looked like.
        </p>
      </section>
    </main>
  );
}
