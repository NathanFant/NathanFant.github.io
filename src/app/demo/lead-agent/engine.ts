// A small copy of the idea behind the real pricing engine. All rates, costs and leads here are made up.
export type Job = "concrete" | "siding" | "gutters";

export const JOBS: Record<Job, { label: string; unit: string; rate: number; perHour: number; ask: string }> = {
  concrete: { label: "Pressure wash concrete", unit: "sq ft", rate: 0.25, perHour: 350, ask: "Roughly how long and wide is the area?" },
  siding: { label: "Wash siding", unit: "sq ft", rate: 0.4, perHour: 250, ask: "How many stories is the house, and which sides need washing?" },
  gutters: { label: "Clean gutters", unit: "ft", rate: 1.25, perHour: 60, ask: "About how many feet of gutter, and is it one story or two?" },
};

const CREW = 2;
const PAY_PER_HOUR = 20;
const SUPPLIES = 15;
const FUEL_PER_MILE = 0.2;
export const TARGET_MARGIN = 20;

export type Lead = {
  id: string;
  name: string;
  town: string;
  message: string;
  job: Job;
  size: number | null; // null = the customer didn't say
  lotAcres: number | null; // null = no confident match in the parcel lookup
  miles: number;
};

export const LEADS: Lead[] = [
  { id: "complete", name: "Sample customer A", town: "Maple Ridge", message: "Need my driveway washed. It's about 40 by 20 feet.", job: "concrete", size: 800, lotAcres: 0.31, miles: 6 },
  { id: "missing", name: "Sample customer B", town: "Cedar Hollow", message: "Gutters are overflowing, can you come clean them?", job: "gutters", size: null, lotAcres: 0.42, miles: 14 },
  { id: "bad-fit", name: "Sample customer C", town: "Far Point", message: "Can you wash one side of my house? Around 300 sq ft.", job: "siding", size: 300, lotAcres: null, miles: 48 },
];

export function price(job: Job, size: number, miles: number) {
  const { rate, perHour } = JOBS[job];
  const total = Math.round(size * rate * 100) / 100;
  const hours = size / perHour + (miles * 2) / 45; // work time plus the round trip
  const crew = hours * CREW * PAY_PER_HOUR;
  const fuel = miles * 2 * FUEL_PER_MILE;
  const net = total - crew - fuel - SUPPLIES;
  const margin = total > 0 ? (net / total) * 100 : 0;
  return { total, crew, fuel, supplies: SUPPLIES, net, margin, passes: margin >= TARGET_MARGIN };
}

/** Sizes to price when the customer didn't give one. */
export const GUESSES: Record<Job, number[]> = { concrete: [400, 800, 1200], siding: [800, 1500, 2200], gutters: [120, 180, 240] };

export function brief(lead: Lead) {
  const missing: string[] = [];
  const risks: string[] = [];
  if (lead.size === null) missing.push(JOBS[lead.job].ask);
  if (lead.lotAcres === null) missing.push("Can you confirm the full street address? The lot lookup had no clear match.");
  if (lead.miles > 25) risks.push(`Long drive: ${lead.miles} miles each way.`);
  const sizes = lead.size === null ? GUESSES[lead.job] : [lead.size];
  const quotes = sizes.map((size) => ({ size, ...price(lead.job, size, lead.miles) }));
  if (quotes.some((q) => !q.passes)) risks.push(`${quotes.every((q) => !q.passes) ? "This job doesn't" : "The smallest jobs don't"} clear the ${TARGET_MARGIN}% margin target.`);
  const next = quotes.every((q) => !q.passes)
    ? "Pass, or offer to combine it with more work on the same trip."
    : missing.length
      ? "Ask what's missing before giving a firm price."
      : "Call the customer and confirm the quote.";
  return { quotes, missing, risks, next };
}
