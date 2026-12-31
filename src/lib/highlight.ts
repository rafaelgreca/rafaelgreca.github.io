export interface Segment {
  text: string
  strong: boolean
}

// Text wrapped in **double asterisks** in cv.json. The capture group keeps it in split().
const BOLD = /\*\*(.+?)\*\*/

/**
 * Splits a highlight into plain and bold segments. Bold spans are marked by hand in cv.json
 * so each figure is bolded together with what it measures ("reduced false positives by 21%").
 */
export function emphasize(text: string): Array<Segment> {
  // split() with a capturing group alternates: plain, match, plain, match, ...
  return text
    .split(BOLD)
    .map((part, i) => ({ text: part, strong: i % 2 === 1 }))
    .filter((segment) => segment.text !== "")
}
