export const KINDS = {
  mapel: 'Mapel',
  bidang: 'Bidang materi',
  bab: 'Bab',
  subbab: 'Subbab',
  topik: 'Topik',
  kelas: 'Kelas',
  sekolah: 'Sekolah',
  cabang: 'Cabang'
}

export const kindKey = (label) => Object.keys(KINDS).find((k) => KINDS[k] === label) ?? label
