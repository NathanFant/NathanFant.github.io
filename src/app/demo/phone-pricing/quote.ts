import { JOBS, type Job } from "../lead-agent/engine";

export type Photo = { id: string; label: string; job: Job; length: number; width: number | null }; // width null = priced by length

export const PHOTOS: Photo[] = [
  { id: "drive", label: "Driveway", job: "concrete", length: 36, width: 20 },
  { id: "walk", label: "Front walk", job: "concrete", length: 30, width: 5 },
  { id: "wall", label: "Back wall", job: "siding", length: 40, width: 9 },
  { id: "gutter", label: "Front gutter", job: "gutters", length: 48, width: null },
];

export const size = (p: Photo) => (p.width === null ? p.length : p.length * p.width);

/** Every number the customer sees comes from here, in whole cents. */
export function quote(photos: Photo[]) {
  const lines = photos.map((p) => ({
    label: `${JOBS[p.job].label}: ${p.label.toLowerCase()}`,
    detail: `${size(p).toLocaleString("en-US")} ${JOBS[p.job].unit}`,
    cents: Math.round(size(p) * JOBS[p.job].rate * 100),
  }));
  return { lines, cents: lines.reduce((sum, l) => sum + l.cents, 0) };
}
