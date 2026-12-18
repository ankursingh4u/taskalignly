import * as pdfjs from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.mjs?url'
import { VIEW_PDF_PAGES, type PdfPage } from './preview.js'

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl

/**
 * A PDF's pages, each drawn once to a picture.
 *
 * Handing a PDF to the browser's own viewer read every size and theme the
 * device was set to, and some pages came back solid black — a PDF with no
 * filled background, under a viewer whose own dark mode paints behind it.
 * Drawn here instead, at this one scale, on this one background, a page is
 * the same picture on every device.
 *
 * In a chunk of its own, like `sheet.ts` and `word.ts`: pdf.js and its
 * worker arrive the first time a PDF is opened and not before
 * (`vite.config.ts`, `assets/later/`).
 */
export async function readPdfPages(bytes: Uint8Array): Promise<{ pages: PdfPage[]; leftOut: number }> {
  const loadingTask = pdfjs.getDocument({ data: bytes })
  try {
    const doc = await loadingTask.promise
    const most = Math.min(doc.numPages, VIEW_PDF_PAGES)
    const pages: PdfPage[] = []
    /* The device's own pixels, for a canvas drawn once and never redrawn on
       a sharper screen; the page itself stays the size `shown` says. */
    const dpr = typeof devicePixelRatio === 'number' && devicePixelRatio > 0 ? devicePixelRatio : 1
    for (let n = 1; n <= most; n++) {
      const page = await doc.getPage(n)
      const shown = page.getViewport({ scale: 1.5 })
      const drawn = page.getViewport({ scale: 1.5 * dpr })
      const canvas = document.createElement('canvas')
      canvas.width = Math.ceil(drawn.width)
      canvas.height = Math.ceil(drawn.height)
      const ctx = canvas.getContext('2d', { alpha: false })
      if (!ctx) throw new Error('no 2d context')
      /* The sheet under the page: a PDF with nothing painted behind its
         text is white on paper, never whatever the browser feels like. */
      ctx.fillStyle = '#fff'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      await page.render({ canvas, viewport: drawn }).promise
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'))
      if (!blob) throw new Error('could not draw the page')
      pages.push({ width: shown.width, height: shown.height, url: URL.createObjectURL(blob) })
      page.cleanup()
    }
    return { pages, leftOut: doc.numPages - most }
  } finally {
    await loadingTask.destroy()
  }
}

/** The pictures a PDF's pages were drawn into, given back to the browser. */
export function forgetPdfPages(pages: PdfPage[]): void {
  for (const p of pages) URL.revokeObjectURL(p.url)
}
