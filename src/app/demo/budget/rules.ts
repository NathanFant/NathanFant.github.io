// Made-up charges. A small copy of the rule in the real app.
export type Charge = { id: string; link: "old" | "new"; day: number; name: string; cents: number };
export type Rule = "id" | "lookalike" | "link";

const REAL: [number, string, number][] = [
  [1, "Rent", 80000],
  [3, "Groceries", 9240],
  [5, "Coffee", 450],
  [5, "Coffee", 450], // a second real coffee on the same day
  [8, "Gas", 3860],
];
export const TRUE_TOTAL = REAL.reduce((s, [, , cents]) => s + cents, 0);

const from = (link: "old" | "new"): Charge[] => REAL.map(([day, name, cents], i) => ({ id: `${link}-${i + 1}`, link, day, name, cents }));
export const charges = (relinked: boolean) => (relinked ? [...from("old"), ...from("new")].sort((a, b) => a.day - b.day) : from("old"));

/** Returns the ids that get counted. */
export function counted(rows: Charge[], rule: Rule): Set<string> {
  if (rule === "id") return new Set(rows.map((r) => r.id)); // every id is different, so nothing is caught
  const groups = new Map<string, Charge[]>();
  for (const r of rows) {
    const key = `${r.day}|${r.name}|${r.cents}`;
    groups.set(key, [...(groups.get(key) ?? []), r]);
  }
  const keep = new Set<string>();
  for (const group of groups.values()) {
    if (rule === "lookalike") keep.add(group[0].id);
    else {
      // Only collapse across links. Repeats inside one link are real purchases.
      const link = group.some((r) => r.link === "old") ? "old" : "new";
      group.filter((r) => r.link === link).forEach((r) => keep.add(r.id));
    }
  }
  return keep;
}

export const spent = (rows: Charge[], rule: Rule) => {
  const keep = counted(rows, rule);
  return rows.filter((r) => keep.has(r.id)).reduce((s, r) => s + r.cents, 0);
};
