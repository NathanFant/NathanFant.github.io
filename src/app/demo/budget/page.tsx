import type { Metadata } from "next";
import BudgetDemo from "./BudgetDemo";

export const metadata: Metadata = {
  title: "Budget Dashboard demo | Nathan Fant",
  description: "See the duplicate charges bug in Nathan Fant's budget app and how it was fixed, with made-up charges.",
};

export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-14">
      <a href="/#projects" className="link font-mono text-sm">&larr; back to portfolio</a>
      <h1 className="text-3xl font-semibold text-text mt-8 mb-3">The month that doubled</h1>
      <p className="text-muted leading-relaxed mb-4 max-w-xl">
        My budget app said I had spent about twice what I expected in one month. I knew I hadn&apos;t made or spent that
        much, so I had Claude audit the data and find out if the number was right. It wasn&apos;t.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-10 max-w-xl border-l-2 border-border pl-4">
        This is a demo of that one bug. The charges are made up, and it isn&apos;t connected to a bank or to my real app.
      </p>
      <BudgetDemo />
      <section className="mt-12">
        <h2 className="text-xl font-semibold text-text mb-4">What happened</h2>
        <ul className="space-y-3 text-sm text-muted leading-relaxed list-disc pl-5">
          <li><strong className="text-text">The cause.</strong> Linking the same bank a second time brought the same charges in again under new IDs.</li>
          <li><strong className="text-text">My part.</strong> I noticed the number couldn&apos;t be right, asked for an audit, and told Claude to fix it so it wouldn&apos;t happen to anyone else using the app.</li>
          <li><strong className="text-text">Claude&apos;s part.</strong> It searched the data, found the cause, and wrote the fix and its tests.</li>
        </ul>
      </section>
    </main>
  );
}
