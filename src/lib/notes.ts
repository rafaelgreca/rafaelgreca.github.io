import { getCollection, type CollectionEntry } from "astro:content"

export type Note = CollectionEntry<"notes">

/**
 * Notes visible on the site, newest first. Drafts show up in `pnpm dev`
 * (so you can preview them) but never in the production build.
 */
export async function getNotes(): Promise<Array<Note>> {
  const notes = await getCollection("notes", ({ data }) => import.meta.env.DEV || !data.draft)
  return notes.sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
}

export function formatNoteDate(date: Date): string {
  return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" })
}

export function readingTime(markdown = ""): string {
  const words = markdown.split(/\s+/).filter(Boolean).length
  return `${Math.max(1, Math.round(words / 220))} min read`
}
