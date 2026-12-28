// Made-up jobs, stores and prices. Days are days of a sample month; amounts are in cents.
export type Job = { name: string; from: number; to: number; needs: string[] };
export type Receipt = { id: string; label: string; store: string; day: number; items: [string, number][]; tax: number; total: number };

export const JOBS: Job[] = [
  { name: "Rivera deck repair", from: 3, to: 7, needs: ["lumber", "screws", "sealant"] },
  { name: "Chen flowerbeds", from: 6, to: 10, needs: ["mulch", "shrubs", "edging"] },
  { name: "Okafor flowerbeds", from: 9, to: 13, needs: ["mulch", "shrubs", "topsoil"] },
];

export const RECEIPTS: Receipt[] = [
  { id: "clear", label: "Clear match", store: "Sample Lumber", day: 4, items: [["lumber", 8600], ["screws", 1400]], tax: 900, total: 10900 },
  { id: "two", label: "Two possible jobs", store: "Sample Nursery", day: 9, items: [["mulch", 4500], ["shrubs", 9600]], tax: 1269, total: 15369 },
  { id: "misread", label: "Misread number", store: "Sample Hardware", day: 5, items: [["sealant", 2800]], tax: 252, total: 8052 },
];

export function check(r: Receipt) {
  const sum = r.items.reduce((s, [, cents]) => s + cents, 0) + r.tax;
  const mathOk = sum === r.total;
  const jobs = JOBS.map((job) => {
    const inTime = r.day >= job.from - 1 && r.day <= job.to; // supplies can be bought the day before
    const shared = r.items.filter(([item]) => job.needs.includes(item)).map(([item]) => item);
    return { job, inTime, shared, fits: inTime && shared.length === r.items.length };
  });
  const fits = jobs.filter((j) => j.fits);
  const filed = mathOk && fits.length === 1 ? fits[0].job : null;
  const question = filed
    ? null
    : !mathOk
      ? "The numbers on this receipt don't add up. Can you check the photo?"
      : fits.length > 1
        ? `This could be for ${fits.map((f) => f.job.name).join(" or ")}. Which one?`
        : "I couldn't find a job that fits this receipt. Which one is it for?";
  return { sum, mathOk, jobs, filed, question };
}
