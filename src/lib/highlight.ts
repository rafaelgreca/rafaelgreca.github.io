export interface Segment {
  text: string
  strong: boolean
}

// Figures such as "21%", "33%", "4x", "1.5x". The capture group keeps them in split().
const METRIC = /(\d+(?:\.\d+)?(?:%|x(?![a-z])))/i

/** Splits a highlight into plain and bold segments so key figures stand out. */
export function emphasizeMetrics(text: string): Array<Segment> {
  // split() with a capturing group alternates: plain, match, plain, match, ...
  return text
    .split(METRIC)
    .map((part, i) => ({ text: part, strong: i % 2 === 1 }))
    .filter((segment) => segment.text !== "")
}
