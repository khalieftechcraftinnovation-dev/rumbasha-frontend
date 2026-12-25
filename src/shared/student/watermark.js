// Logo Rumbasha sebagai tanda air: ditumpuk di atas halaman pada penampil modul, dan dicetak ke
// setiap halaman pada PDF yang diunduh. Sudut dan transparansinya sama di keduanya.
import { degrees, PDFDocument, rgb, StandardFonts } from 'pdf-lib'

export const WATERMARK = {
  src: '/images/logo-rumbasha.webp',
  opacity: 0.09,
  angle: 25,
  width: 0.62
}

// Kaki halaman bawaan PDF (logo, akun sosial media, nomor halaman buku) ditutup putih, lalu diganti
// nomor halaman modul ini. `cover` = tinggi pita penutup sebagai pecahan tinggi halaman, diukur
// dari bawah sampai tepat di bawah garis pemisah kaki halaman. Ukuran huruf = pecahan lebar halaman.
export const FOOTER = { cover: 0.088, size: 0.016, ink: [0.25, 0.27, 0.4] }

/** Kaki halaman pada kanvas penampil (ukuran piksel kanvas). */
export function paintFooter(ctx, width, height, page) {
  const band = height * FOOTER.cover
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, height - band, width, band)
  ctx.fillStyle = `rgb(${FOOTER.ink.map((c) => Math.round(c * 255)).join(',')})`
  ctx.font = `${Math.round(width * FOOTER.size)}px system-ui, sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(String(page), width / 2, height - band / 2)
}

/** Logo (webp) -> PNG, karena pdf-lib hanya bisa menyisipkan PNG dan JPG. */
async function logoPng() {
  const blob = await (await fetch(WATERMARK.src)).blob()
  const bitmap = await createImageBitmap(blob)
  const canvas = document.createElement('canvas')
  canvas.width = bitmap.width
  canvas.height = bitmap.height
  canvas.getContext('2d').drawImage(bitmap, 0, 0)
  const png = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'))
  return png.arrayBuffer()
}

/** Salinan PDF dengan logo di tengah setiap halaman. */
export async function stampWatermark(blob) {
  const [bytes, logo] = await Promise.all([blob.arrayBuffer(), logoPng()])
  const pdf = await PDFDocument.load(bytes)
  const image = await pdf.embedPng(logo)
  const font = await pdf.embedFont(StandardFonts.Helvetica)
  const theta = (WATERMARK.angle * Math.PI) / 180

  pdf.getPages().forEach((page, i) => {
    const { width: pw, height: ph } = page.getSize()
    // Kaki halaman asli ditutup dan diganti nomor halaman (sama dengan di penampil)
    const band = ph * FOOTER.cover
    page.drawRectangle({ x: 0, y: 0, width: pw, height: band, color: rgb(1, 1, 1) })
    const label = String(i + 1)
    const size = pw * FOOTER.size
    page.drawText(label, {
      x: pw / 2 - font.widthOfTextAtSize(label, size) / 2,
      y: band / 2 - size * 0.35,
      size,
      font,
      color: rgb(...FOOTER.ink)
    })
    const width = pw * WATERMARK.width
    const height = (width * image.height) / image.width
    // pdf-lib memutar gambar terhadap pojok kiri-bawahnya; titik awal digeser agar pusatnya di tengah halaman
    const x = pw / 2 - ((width / 2) * Math.cos(theta) - (height / 2) * Math.sin(theta))
    const y = ph / 2 - ((width / 2) * Math.sin(theta) + (height / 2) * Math.cos(theta))
    page.drawImage(image, {
      x,
      y,
      width,
      height,
      rotate: degrees(WATERMARK.angle),
      opacity: WATERMARK.opacity
    })
  })
  return new Blob([await pdf.save()], { type: 'application/pdf' })
}
