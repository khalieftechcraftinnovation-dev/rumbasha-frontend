export const FOLDERS = ['Soal', 'Materi', 'Banner', 'Landing']

export const readFile = (file) =>
  new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.readAsDataURL(file)
  })

export const imageSize = (src) =>
  new Promise((resolve) => {
    const img = new Image()
    img.onload = () => resolve(`${img.naturalWidth}×${img.naturalHeight}`)
    img.onerror = () => resolve('')
    img.src = src
  })

export const today = () =>
  new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })

/** "Mapel › Bab" bila punya hirarki, selain itu daftar tag. */
export const caption = ({ hierarchy, tags }) => {
  if (!hierarchy) return tags ? `#${tags.split(/[ ,]+/).join(', ')}` : ''
  const parts = hierarchy.split(' › ')
  return [parts[0], parts.at(-1)].join(' › ')
}
