import { existsSync } from "node:fs"
import { join } from "node:path"
import { basics } from "@cv"

/** Drop your CV at public/cv.pdf; every "Download CV" link appears only once it exists. */
export const CV_PDF = "/cv.pdf"
export const hasCvPdf = existsSync(join(process.cwd(), "public", "cv.pdf"))
/** File name the browser saves the CV as, e.g. "Rafael-Greca-Vieira-CV.pdf". */
export const CV_FILENAME = `${basics.name.trim().replace(/\s+/g, "-")}-CV.pdf`
