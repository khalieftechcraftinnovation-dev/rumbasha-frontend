// Backend mengirim hirarki gambar sebagai { subject, subject_field, chapter, subchapter, topic },
// masing-masing { id, name }. Jenjang dan kelas tidak disimpan di gambar.
const LEVELS = ['subject', 'subject_field', 'chapter', 'subchapter', 'topic']

/** "Mapel › Bidang › Bab" dari hirarki bernama; kosong bila tidak punya. */
export const hierarchyText = (image) =>
  LEVELS.map((key) => image.hierarchy?.[key]?.name)
    .filter(Boolean)
    .join(' › ')
