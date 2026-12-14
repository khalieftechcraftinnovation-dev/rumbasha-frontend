// Warna per mapel & level — dipakai bersama halaman admin.
const TONES = {
  Matematika: ['#EEF0FF', '#3F4197'],
  IPA: ['#E9F6EF', '#14A06B'],
  'B. Indonesia': ['#FDECEC', '#E5574D'],
  'B. Inggris': ['#E8F2FF', '#2A86DB'],
  IPS: ['#E3F5F5', '#0E9AA0']
}
export const SUBJECTS = Object.keys(TONES)
export const subjectTone = (mapel) => TONES[mapel] ?? ['#FFF0E3', '#F78433']
export const LEVEL_TONE = { Mudah: 'success', Sedang: 'warning', Sulit: 'danger' }
