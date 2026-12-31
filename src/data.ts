// Typed entry point for cv.json, imported everywhere as "@cv".
// Assigning to `CV` makes `astro check` validate cv.json against src/cv.d.ts.
import raw from "../cv.json"
import type { CV } from "./cv"

const cv: CV = raw

export const {
  basics,
  work,
  education,
  publications,
  interests,
  projects,
  skills = [],
  languages = [],
  certificates = [],
} = cv
