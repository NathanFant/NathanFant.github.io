// Made-up customers, jobs and prices.
export type Kind = "quote" | "invoice" | "receipt";
export type JobFile = { customer: string; job: string; words: string[]; lines: [string, number][] }; // amounts in cents

export const FILES: JobFile[] = [
  { customer: "Rivera", job: "Driveway wash", words: ["driveway"], lines: [["Pressure wash driveway, 720 sq ft", 18000], ["Pressure wash front walk, 150 sq ft", 3750]] },
  { customer: "Rivera", job: "Gutter cleaning", words: ["gutter", "gutters"], lines: [["Clean gutters, 180 ft", 22500]] },
  { customer: "Chen", job: "Flowerbed refresh", words: ["flowerbed", "flowerbeds", "bed", "beds"], lines: [["Plants and mulch", 34000], ["Labor", 42000]] },
];

export const total = (f: JobFile) => f.lines.reduce((sum, [, cents]) => sum + cents, 0);

const KINDS: [Kind, string[]][] = [
  ["quote", ["quote", "estimate"]],
  ["invoice", ["invoice", "bill"]],
  ["receipt", ["receipt", "reciept"]],
];

export type Answer = { ok: true; kind: Kind; file: JobFile } | { ok: false; ask: string };

/** A simple word match. The real one is Claude reading the request. */
export function answer(request: string): Answer {
  const words = request.toLowerCase().replace(/['’]s\b/g, "").split(/[^a-z]+/);
  const has = (list: string[]) => list.some((w) => words.includes(w));
  const kinds = KINDS.filter(([, list]) => has(list));
  if (kinds.length !== 1) return { ok: false, ask: "Do you need a quote, an invoice or a receipt?" };
  const theirs = FILES.filter((f) => words.includes(f.customer.toLowerCase()));
  if (!theirs.length) return { ok: false, ask: "I can't find a job file for that customer. Who is it for?" };
  const named = theirs.filter((f) => has(f.words));
  const namesOther = FILES.some((f) => !theirs.includes(f) && has(f.words));
  if (!named.length && namesOther) return { ok: false, ask: `I don't have that job on file for ${theirs[0].customer}. I have: ${theirs.map((f) => f.job.toLowerCase()).join(", ")}.` };
  const matches = named.length ? named : theirs;
  if (matches.length > 1) return { ok: false, ask: `${matches[0].customer} has more than one job: ${matches.map((f) => f.job.toLowerCase()).join(", ")}. Which one?` };
  return { ok: true, kind: kinds[0][0], file: matches[0] };
}
