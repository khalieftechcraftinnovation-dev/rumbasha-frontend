// Teks UI Quiz Trial (/quiz-trial, /trial) dan Login. { id, en }
const t = (id, en) => ({ id, en })

export const QUIZ_UI = {
  navPricing: t('Paket & Biaya', 'Packages & Fees'),
  navLogin: t('Masuk', 'Sign in'),
  navRegister: t('Daftar', 'Register'),
  badge: t('Gratis · 10 soal · 10 menit', 'Free · 10 questions · 10 minutes'),
  title: t(
    'Cek kemampuanmu dengan Quiz Trial Rumbasha',
    'Check your skills with the Rumbasha Trial Quiz'
  ),
  intro: t(
    'Isi data singkat dulu, lalu kerjakan 10 soal acak. Hasil dan saran paket belajar langsung keluar, dan tim kami bisa membantu lewat WhatsApp.',
    'Fill in a few details first, then answer 10 random questions. Your result and a package suggestion appear instantly, and our team can help on WhatsApp.'
  ),
  formTitle: t('Data calon murid', 'Student details'),
  required: t('Tanda', 'Fields marked'),
  requiredTail: t('wajib diisi.', 'are required.'),
  name: t('Nama lengkap', 'Full name'),
  namePh: t('Nama calon murid', "Student's name"),
  school: t('Asal sekolah', 'School'),
  phone: t('Nomor WhatsApp', 'WhatsApp number'),
  phoneHint: t(
    'Hasil quiz dan info kelas dikirim ke nomor ini.',
    'Quiz results and class info will be sent to this number.'
  ),
  level: t('Jenjang', 'Level'),
  grade: t('Kelas', 'Grade'),
  choose: t('Pilih', 'Choose'),
  chooseLevelFirst: t('Pilih jenjang dulu', 'Choose a level first'),
  gradeN: t('Kelas', 'Grade'),
  start: t('Mulai quiz trial', 'Start the trial quiz'),
  saving: t('Menyimpan…', 'Saving…'),
  privacy: t(
    'Data hanya dipakai tim Rumbasha untuk menghubungi kamu soal kelas. Tidak dibagikan ke pihak lain.',
    'Your data is only used by the Rumbasha team to contact you about classes. It is never shared with third parties.'
  ),
  quizOf: t('Quiz trial', 'Trial quiz'),
  questionOf: t('Soal {n} dari {total}', 'Question {n} of {total}'),
  question: t('Soal', 'Question'),
  multipleChoice: t('Pilihan ganda', 'Multiple choice'),
  prev: t('Sebelumnya', 'Previous'),
  next: t('Selanjutnya', 'Next'),
  seeResult: t('Lihat hasil', 'See result'),
  grading: t('Menilai…', 'Grading…'),
  asideTitle: t('Quiz trial', 'Trial quiz'),
  free: t('Gratis', 'Free'),
  asideBody: t(
    '10 soal acak untuk lihat posisimu sekarang. Hasilnya langsung keluar.',
    '10 random questions to see where you stand. Results appear instantly.'
  ),
  saveTitle: t('Mau simpan skor?', 'Want to save your score?'),
  saveBody: t(
    'Daftar untuk menyimpan skor dan membuka pembahasan tiap soal.',
    'Register to save your score and unlock explanations for every question.'
  ),
  correctLabel: t('Jawaban benar', 'Correct answers'),
  great: t('Hebat!', 'Great job!'),
  okay: t('Lumayan!', 'Not bad!'),
  basics: t('Ayo mulai dari dasar!', "Let's start from the basics!"),
  strongIn: t('Kuat di {x}', 'Strong in {x}'),
  needPractice: t('Masih perlu banyak latihan', 'Still needs plenty of practice'),
  weakIn: t(', masih sering keliru di {x}.', ', still often wrong in {x}.'),
  discussion: t('Pembahasan {n} soal', 'Explanations for {n} questions'),
  discussionBody: t(
    'Daftar untuk membuka pembahasan dan ikut peringkat.',
    'Register to unlock explanations and join the leaderboard.'
  ),
  suggested: t('Paket yang cocok', 'Recommended package'),
  perMonth: t('/ bulan · tryout mingguan', '/ month · weekly tryouts'),
  registerNow: t('Daftar sekarang', 'Register now'),
  retry: t('Ulangi quiz trial', 'Retake the trial quiz')
}

export const MAPEL_EN = {
  Matematika: 'mathematics',
  IPA: 'science',
  'B. Indonesia': 'Indonesian',
  'B. Inggris': 'English',
  IPS: 'social studies'
}

export const LOGIN_UI = {
  asideTitle: t(
    'Modul, quiz, dan tryout dalam satu akun.',
    'Modules, quizzes and tryouts in one account.'
  ),
  asideSub: t(
    'Untuk siswa SD, SMP, dan SMA Rumbasha.',
    'For Rumbasha primary and junior-high students.'
  ),
  title: t('Masuk ke akunmu', 'Sign in to your account'),
  sub: t(
    'Akun dibuat admin Rumbasha saat kamu daftar paket.',
    'Your account is created by a Rumbasha admin when you sign up for a package.'
  ),
  identifier: t('Username', 'Username'),
  password: t('Kata sandi', 'Password'),
  remember: t('Ingat saya', 'Remember me'),
  forgot: t('Lupa kata sandi?', 'Forgot password?'),
  forgotDesc: t(
    'Kirim permintaan ke admin. Admin akan membuat kata sandi baru dan menghubungimu.',
    'Send a request to the admin, who will set a new password and contact you.'
  ),
  forgotIdentifier: t('Username, email, atau No. HP', 'Username, email or phone number'),
  forgotContact: t('No. WhatsApp yang bisa dihubungi', 'WhatsApp number we can reach'),
  forgotNote: t('Pesan untuk admin (opsional)', 'Message to the admin (optional)'),
  forgotSubmit: t('Kirim permintaan', 'Send request'),
  forgotSending: t('Mengirim…', 'Sending…'),
  forgotSent: t(
    'Permintaan terkirim. Jika akun terdaftar, admin akan menghubungimu.',
    'Request sent. If the account exists, an admin will contact you.'
  ),
  forgotClose: t('Tutup', 'Close'),
  submit: t('Masuk', 'Sign in'),
  checking: t('Memeriksa…', 'Checking…'),
  or: t('atau', 'or'),
  tryQuiz: t('Coba quiz gratis', 'Try the free quiz'),
  demoTitle: t('Akun demo (preview)', 'Demo accounts (preview)'),
  demoPass: t('sandi', 'password'),
  needHelp: t('Butuh bantuan?', 'Need help?'),
  chatAdmin: t('Chat admin', 'Chat with admin'),
  roles: { Siswa: t('Siswa', 'Student'), Admin: t('Admin', 'Admin') },
  invalid: t('Username atau kata sandi salah.', 'Incorrect username or password.')
}

export const DEMO_ACCOUNTS = [
  { role: 'Siswa', email: 'student@mail.com', password: 'student' },
  { role: 'Admin', email: 'admin@mail.com', password: 'admin' }
]
