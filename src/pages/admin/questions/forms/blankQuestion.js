export const SAMPLE_OPTIONS = ['$\\f{11}{12}$', '$\\f{5}{12}$', '$\\f{3}{7}$', '$\\f{8}{12}$', '1']

export const blank = (type) => ({
  type,
  jenjang: 'SMP',
  grade: 7,
  subject: 'Matematika',
  bidang: 'Bilangan',
  bab: 'Pecahan',
  subbab: '',
  topik: '',
  level: 'Mudah',
  prompt: 'Hasil dari $\\f{2}{3} + \\f{1}{4}$ adalah …',
  options: SAMPLE_OPTIONS,
  answer: '0',
  explanation: '',
  tag: 'Daily Quiz,Uji Kom',
  media: { blocks: [] }
})
