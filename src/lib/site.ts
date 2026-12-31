import { existsSync } from "node:fs"
import { join } from "node:path"

/** Drop your CV at public/cv.pdf; every "Download CV" link appears only once it exists. */
export const CV_PDF = "/cv.pdf"
export const hasCvPdf = existsSync(join(process.cwd(), "public", "cv.pdf"))
/** File name the browser saves the CV as. */
export const CV_FILENAME = "CV_RafaelGreca.pdf"
