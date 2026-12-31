import type { DateStr } from "@/cv"

function parse(date: DateStr): { year: number; month: number | null } {
  const [year, month] = date.split("-")
  return { year: Number(year), month: month ? Number(month) - 1 : null }
}

/** "2026-03" → "Mar 2026", "2026" → "2026" */
export function formatDate(date: DateStr): string {
  const { year, month } = parse(date)
  if (month === null) return String(year)
  return new Date(year, month, 1).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
  })
}

/** "Mar 2026 — Present" */
export function formatRange(start: DateStr, end: DateStr | null): string {
  return `${formatDate(start)} — ${end ? formatDate(end) : "Present"}`
}

/** "2025-08" → "2025" */
export function year(date: DateStr): string {
  return String(parse(date).year)
}

/**
 * Length of a role, counting both the first and last month (as LinkedIn does):
 * Mar 2025 → Jan 2026 is "11 mos". Ongoing roles are measured up to the build date.
 */
export function duration(start: DateStr, end: DateStr | null): string {
  const s = parse(start)
  const now = new Date()
  const e = end ? parse(end) : { year: now.getFullYear(), month: now.getMonth() }
  const total = (e.year - s.year) * 12 + ((e.month ?? 11) - (s.month ?? 0)) + 1
  const years = Math.floor(total / 12)
  const months = total % 12
  const parts = []
  if (years) parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`)
  if (months) parts.push(`${months} ${months === 1 ? "mo" : "mos"}`)
  return parts.join(" ")
}
