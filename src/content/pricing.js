// Konten halaman Paket & Harga (/pricing) — dari bundle situs asli. Teks { id, en }.

const t = (id, en) => ({ id, en })
const f = (id, en, ok = true) => [t(id, en), ok]

const NOTE_OFFLINE = t(
  'Biaya tidak dicantumkan karena menyesuaikan cabang, jadwal, dan jumlah pertemuan. Admin akan mengirim rincian biaya setelah Anda memilih paket.',
  'Fees are not listed because they depend on the branch, schedule, and number of sessions. Our admin will send the fee details once you choose a package.'
)

const SMALL_GROUP = t('Kelompok kecil', 'Small group')
const ONE_ON_ONE = t('1-on-1', '1-on-1')
const MONTHLY = t('Bulanan', 'Monthly')
const WEEKLY = t('Mingguan', 'Weekly')
const EVERY_SESSION = t('Tiap pertemuan', 'Every session')
const FIXED = t('Tetap', 'Fixed')
const FLEXIBLE = t('Fleksibel', 'Flexible')
const PARENT_REPORT = t('Laporan ke orang tua', 'Reports to parents')
const SCHEDULE = t('Jadwal', 'Schedule')
const LEVEL = t('Jenjang', 'Level')
const FORMAT = t('Format kelas', 'Class format')
const FIXED_TEACHER = t('Pengajar tetap', 'Dedicated teacher')

export const PRICING_TABS = [
  {
    id: 'sd',
    tab: t('Pra SD & SD', 'Pre-Primary & SD'),
    eyebrow: t('Paket bimbel Pra SD & SD', 'Pre-Primary & SD tutoring packages'),
    title: t(
      'Paket belajar Pra SD & SD di Rumbasha',
      'Pre-Primary & SD learning packages at Rumbasha'
    ),
    desc: t(
      'Belajar tatap muka di cabang Rumbasha dengan kelas kecil dan pengajar tetap. Lihat isi tiap paket, lalu tanyakan biaya dan jadwal ke admin.',
      'Face-to-face learning at Rumbasha branches with small classes and dedicated teachers. See what each package includes, then ask our admin about fees and schedules.'
    ),
    note: NOTE_OFFLINE,
    compareIntro: t(
      'Lihat perbedaan isi tiap paket Pra SD & SD sebelum memilih.',
      'Compare the Pre-Primary & SD packages before choosing.'
    ),
    pakets: [
      {
        name: t('Calistung', 'Calistung (3R)'),
        desc: t(
          'Fondasi baca, tulis, dan hitung untuk anak yang baru mulai sekolah.',
          'Reading, writing and arithmetic foundations for children just starting school.'
        ),
        meta: t(
          'Tatap muka di cabang · Pra SD – kelas 3 SD',
          'In-branch, face-to-face · Pre-Primary – grade 3'
        ),
        cta: t('Pilih Paket Calistung', 'Choose Calistung'),
        features: [
          f('Membaca & menulis permulaan', 'Early reading & writing'),
          f('Berhitung dasar', 'Basic arithmetic'),
          f('Kelas kecil, pengajar sabar', 'Small classes, patient teachers'),
          f('Lembar kerja & latihan rutin', 'Worksheets & regular practice'),
          f('Laporan bulanan ke orang tua', 'Monthly reports to parents'),
          f('Bimbingan tugas sekolah', 'Homework guidance', false),
          f('Persiapan ujian sekolah', 'School exam preparation', false)
        ]
      },
      {
        name: t('Reguler SD', 'Regular SD'),
        desc: t(
          'Penguatan literasi, numerasi, dan mapel sekolah untuk kelas atas SD.',
          'Strengthening literacy, numeracy and school subjects for upper primary grades.'
        ),
        meta: t('Tatap muka di cabang · Kelas 4–6 SD', 'In-branch, face-to-face · Grades 4–6'),
        cta: t('Pilih Paket Reguler SD', 'Choose Regular SD'),
        features: [
          f('Literasi & numerasi', 'Literacy & numeracy'),
          f('Mapel inti sekolah', 'Core school subjects'),
          f('Bimbingan tugas sekolah', 'Homework guidance'),
          f('Latihan & evaluasi rutin', 'Regular practice & evaluation'),
          f('Persiapan ujian sekolah', 'School exam preparation'),
          f('Pengajar tetap tiap kelas', 'Dedicated teacher per class'),
          f('Laporan mingguan ke orang tua', 'Weekly reports to parents')
        ]
      },
      {
        name: t('Privat SD', 'Private SD'),
        desc: t(
          'Belajar 1-on-1 dengan materi dan ritme yang disesuaikan untuk anak.',
          '1-on-1 learning with material and pace tailored to the child.'
        ),
        meta: t(
          'Tatap muka 1-on-1 · Pra SD – kelas 6 SD',
          '1-on-1 face-to-face · Pre-Primary – grade 6'
        ),
        cta: t('Pilih Paket Privat SD', 'Choose Private SD'),
        features: [
          f('Belajar 1-on-1 dengan pengajar', '1-on-1 learning with a teacher'),
          f('Jadwal fleksibel', 'Flexible schedule'),
          f('Materi sesuai kebutuhan anak', "Material tailored to the child's needs"),
          f('Bimbingan tugas & ujian sekolah', 'Homework & school exam guidance'),
          f('Laporan setiap pertemuan', 'Report after every session'),
          f('Prioritas respons admin', 'Priority admin response')
        ]
      }
    ],
    compare: [
      {
        label: LEVEL,
        values: [
          t('Pra SD – kelas 3', 'Pre-Primary – grade 3'),
          t('Kelas 4–6 SD', 'Grades 4–6'),
          t('Pra SD – kelas 6', 'Pre-Primary – grade 6')
        ]
      },
      { label: FORMAT, values: [SMALL_GROUP, SMALL_GROUP, ONE_ON_ONE] },
      { label: FIXED_TEACHER, values: [true, true, true] },
      {
        label: t('Latihan & evaluasi rutin', 'Regular practice & evaluation'),
        values: [true, true, true]
      },
      { label: t('Bimbingan tugas sekolah', 'Homework guidance'), values: [false, true, true] },
      {
        label: t('Persiapan ujian sekolah', 'School exam preparation'),
        values: [false, true, true]
      },
      { label: PARENT_REPORT, values: [MONTHLY, WEEKLY, EVERY_SESSION] },
      { label: SCHEDULE, values: [FIXED, FIXED, FLEXIBLE] }
    ]
  },
  {
    id: 'smp',
    tab: t('SMP', 'SMP'),
    eyebrow: t('Paket bimbel SMP', 'SMP tutoring packages'),
    title: t('Paket belajar SMP & persiapan TKA', 'SMP learning & TKA preparation packages'),
    desc: t(
      'Kuatkan nilai sekolah sejak kelas 7, lalu siapkan TKA dan seleksi masuk SMA favorit. Lihat isi tiap paket, lalu tanyakan biaya dan jadwal ke admin.',
      'Strengthen school grades from grade 7, then prepare for the TKA and top high-school admission. See what each package includes, then ask our admin about fees and schedules.'
    ),
    note: NOTE_OFFLINE,
    compareIntro: t(
      'Lihat perbedaan isi tiap paket SMP sebelum memilih.',
      'Compare the SMP packages before choosing.'
    ),
    pakets: [
      {
        name: t('Reguler SMP', 'Regular SMP'),
        desc: t(
          'Pendampingan mapel sekolah dan tugas harian untuk murid SMP.',
          'Support with school subjects and daily homework for junior-high students.'
        ),
        meta: t('Tatap muka di cabang · Kelas 7–9 SMP', 'In-branch, face-to-face · Grades 7–9'),
        cta: t('Pilih Paket Reguler SMP', 'Choose Regular SMP'),
        features: [
          f('Mapel inti sekolah', 'Core school subjects'),
          f('Bimbingan tugas sekolah', 'Homework guidance'),
          f('Persiapan ujian sekolah', 'School exam preparation'),
          f('Kelas kecil, pengajar tetap', 'Small classes, dedicated teachers'),
          f('Laporan bulanan ke orang tua', 'Monthly reports to parents'),
          f('Tryout TKA + pembahasan', 'TKA tryouts + discussion', false),
          f('Konsultasi pilih SMA', 'Senior-high selection guidance', false)
        ]
      },
      {
        name: t('Persiapan TKA SMP', 'SMP TKA Preparation'),
        desc: t(
          'Program terarah untuk TKA dan seleksi masuk SMA favorit.',
          'A focused program for the TKA and top high-school admission.'
        ),
        meta: t('Tatap muka di cabang · Kelas 9 SMP', 'In-branch, face-to-face · Grade 9'),
        cta: t('Pilih Paket Persiapan TKA', 'Choose TKA Preparation'),
        features: [
          f('Semua isi paket Reguler SMP', 'Everything in Regular SMP'),
          f('Tes penempatan gratis', 'Free placement test'),
          f('Modul TKA bertahap', 'Step-by-step TKA modules'),
          f('Tryout TKA rutin + pembahasan', 'Regular TKA tryouts + discussion'),
          f('Ikut Tryout Bersama Rumbasha', 'Join the Rumbasha Joint Tryout'),
          f('Laporan mingguan ke orang tua', 'Weekly reports to parents'),
          f('Konsultasi pilih SMA & jalur SPMB', 'SMA & SPMB track guidance')
        ]
      },
      {
        name: t('Privat SMP', 'Private SMP'),
        desc: t(
          'Belajar 1-on-1, bisa fokus ke ujian sekolah atau persiapan TKA.',
          '1-on-1 learning focused on school exams or TKA preparation.'
        ),
        meta: t('Tatap muka 1-on-1 · Kelas 7–9 SMP', '1-on-1 face-to-face · Grades 7–9'),
        cta: t('Pilih Paket Privat SMP', 'Choose Private SMP'),
        features: [
          f('Belajar 1-on-1 dengan pengajar', '1-on-1 learning with a teacher'),
          f('Jadwal fleksibel', 'Flexible schedule'),
          f('Target belajar personal', 'Personal learning goals'),
          f('Fokus ujian sekolah atau TKA', 'Focus on school exams or the TKA'),
          f('Laporan setiap pertemuan', 'Report after every session'),
          f('Prioritas respons admin', 'Priority admin response')
        ]
      }
    ],
    compare: [
      {
        label: LEVEL,
        values: [
          t('Kelas 7–9', 'Grades 7–9'),
          t('Kelas 9', 'Grade 9'),
          t('Kelas 7–9', 'Grades 7–9')
        ]
      },
      { label: FORMAT, values: [SMALL_GROUP, SMALL_GROUP, ONE_ON_ONE] },
      { label: FIXED_TEACHER, values: [true, true, true] },
      {
        label: t('Persiapan ujian sekolah', 'School exam preparation'),
        values: [true, true, true]
      },
      {
        label: t('Tryout TKA + pembahasan', 'TKA tryouts + discussion'),
        values: [false, true, true]
      },
      {
        label: t('Konsultasi pilih SMA & SPMB', 'SMA & SPMB guidance'),
        values: [false, true, true]
      },
      { label: PARENT_REPORT, values: [MONTHLY, WEEKLY, EVERY_SESSION] },
      { label: SCHEDULE, values: [FIXED, FIXED, FLEXIBLE] }
    ]
  },
  {
    id: 'sma',
    tab: t('SMA', 'SMA'),
    eyebrow: t('Paket bimbel SMA', 'SMA tutoring packages'),
    title: t('Paket belajar SMA & persiapan PTN', 'SMA learning & university preparation packages'),
    desc: t(
      'Jaga nilai rapor sejak kelas 10, lalu siapkan TKA dan seleksi masuk PTN. Lihat isi tiap paket, lalu tanyakan biaya dan jadwal ke admin.',
      'Keep report-card grades strong from grade 10, then prepare for the TKA and state-university admission. See what each package includes, then ask our admin about fees and schedules.'
    ),
    note: NOTE_OFFLINE,
    compareIntro: t(
      'Lihat perbedaan isi tiap paket SMA sebelum memilih.',
      'Compare the SMA packages before choosing.'
    ),
    pakets: [
      {
        name: t('Reguler SMA', 'Regular SMA'),
        desc: t(
          'Pendampingan mapel sekolah dan tugas harian untuk murid SMA.',
          'Support with school subjects and daily homework for senior-high students.'
        ),
        meta: t('Tatap muka di cabang · Kelas 10–12 SMA', 'In-branch, face-to-face · Grades 10–12'),
        cta: t('Pilih Paket Reguler SMA', 'Choose Regular SMA'),
        features: [
          f('Mapel inti sesuai kurikulum', 'Core subjects following the curriculum'),
          f('Bimbingan tugas sekolah', 'Homework guidance'),
          f('Persiapan ujian sekolah', 'School exam preparation'),
          f('Kelas kecil, pengajar tetap', 'Small classes, dedicated teachers'),
          f('Laporan bulanan ke orang tua', 'Monthly reports to parents'),
          f('Tryout TKA & SNBT', 'TKA & SNBT tryouts', false),
          f('Konsultasi jurusan & PTN', 'Major & university guidance', false)
        ]
      },
      {
        name: t('Persiapan TKA & PTN', 'TKA & University Preparation'),
        desc: t(
          'Program terarah untuk TKA, SNBT, dan seleksi masuk PTN.',
          'A focused program for the TKA, SNBT and state-university admission.'
        ),
        meta: t('Tatap muka di cabang · Kelas 12 SMA', 'In-branch, face-to-face · Grade 12'),
        cta: t('Pilih Paket Persiapan PTN', 'Choose University Preparation'),
        features: [
          f('Semua isi paket Reguler SMA', 'Everything in Regular SMA'),
          f('Tes penempatan gratis', 'Free placement test'),
          f('Modul TKA & SNBT bertahap', 'Step-by-step TKA & SNBT modules'),
          f('Tryout rutin + pembahasan', 'Regular tryouts + discussion'),
          f('Ikut Tryout Bersama Rumbasha', 'Join the Rumbasha Joint Tryout'),
          f('Laporan mingguan ke orang tua', 'Weekly reports to parents'),
          f('Konsultasi jurusan & PTN', 'Major & university guidance')
        ]
      },
      {
        name: t('Privat SMA', 'Private SMA'),
        desc: t(
          'Belajar 1-on-1, bisa fokus ke mapel tertentu atau persiapan PTN.',
          '1-on-1 learning focused on specific subjects or university preparation.'
        ),
        meta: t('Tatap muka 1-on-1 · Kelas 10–12 SMA', '1-on-1 face-to-face · Grades 10–12'),
        cta: t('Pilih Paket Privat SMA', 'Choose Private SMA'),
        features: [
          f('Belajar 1-on-1 dengan pengajar', '1-on-1 learning with a teacher'),
          f('Jadwal fleksibel', 'Flexible schedule'),
          f('Target belajar personal', 'Personal learning goals'),
          f('Fokus mapel atau persiapan PTN', 'Focus on subjects or university prep'),
          f('Laporan setiap pertemuan', 'Report after every session'),
          f('Prioritas respons admin', 'Priority admin response')
        ]
      }
    ],
    compare: [
      {
        label: LEVEL,
        values: [
          t('Kelas 10–12', 'Grades 10–12'),
          t('Kelas 12', 'Grade 12'),
          t('Kelas 10–12', 'Grades 10–12')
        ]
      },
      { label: FORMAT, values: [SMALL_GROUP, SMALL_GROUP, ONE_ON_ONE] },
      { label: FIXED_TEACHER, values: [true, true, true] },
      {
        label: t('Persiapan ujian sekolah', 'School exam preparation'),
        values: [true, true, true]
      },
      { label: t('Tryout TKA & SNBT', 'TKA & SNBT tryouts'), values: [false, true, true] },
      {
        label: t('Konsultasi jurusan & PTN', 'Major & university guidance'),
        values: [false, true, true]
      },
      { label: PARENT_REPORT, values: [MONTHLY, WEEKLY, EVERY_SESSION] },
      { label: SCHEDULE, values: [FIXED, FIXED, FLEXIBLE] }
    ]
  },
  {
    id: 'elearning',
    tab: t('E-Learning', 'E-Learning'),
    eyebrow: t('Paket langganan E-Learning', 'E-Learning subscription packages'),
    title: t(
      'Belajar fleksibel lewat E-Learning Rumbasha',
      'Flexible learning with Rumbasha E-Learning'
    ),
    desc: t(
      'Akses modul, Daily Quiz, dan tryout dari aplikasi kapan saja. Lihat isi tiap paket di bawah, lalu coba trial E-Learning gratis sebelum berlangganan.',
      'Access modules, Daily Quizzes and tryouts from the app anytime. See what each package includes below, then try E-Learning free before subscribing.'
    ),
    note: t(
      'Harga per bulan untuk satu murid, sudah termasuk akses web & aplikasi. Promo yang berlaku akan dikonfirmasi admin. Trial E-Learning gratis tanpa perlu bayar di awal.',
      'Monthly price per student, including web & app access. Any active promo will be confirmed by our admin. The E-Learning trial is free with no upfront payment.'
    ),
    compareIntro: t(
      'Lihat perbedaan isi tiap paket E-Learning sebelum memilih.',
      'Compare the E-Learning packages before choosing.'
    ),
    pakets: [
      {
        name: t('Basic', 'Basic'),
        desc: t(
          'Belajar mandiri lewat aplikasi dengan modul dan latihan harian.',
          'Self-paced learning in the app with modules and daily practice.'
        ),
        meta: t('Akses web & aplikasi · SD, SMP, SMA', 'Web & app access · SD, SMP, SMA'),
        price: 'Rp49.000',
        cta: t('Pilih Paket Basic', 'Choose Basic'),
        features: [
          f('Modul pembelajaran mapel inti', 'Core-subject learning modules'),
          f('Daily Quiz setiap hari', 'Daily Quiz every day'),
          f('Report Quiz & grafik nilai', 'Quiz reports & score charts'),
          f('Akses web & aplikasi mobile', 'Web & mobile app access'),
          f('Laporan bulanan ke orang tua', 'Monthly reports to parents'),
          f('Uji Kompetensi & Tryout online', 'Online assessments & tryouts', false),
          f('Konsultasi dengan pengajar', 'Teacher consultations', false)
        ]
      },
      {
        name: t('Plus', 'Plus'),
        desc: t(
          'Paling pas untuk persiapan ujian sekolah dan seleksi masuk jenjang berikutnya.',
          'Best for school exam preparation and admission to the next level.'
        ),
        meta: t('Akses web & aplikasi · SD, SMP, SMA', 'Web & app access · SD, SMP, SMA'),
        price: 'Rp99.000',
        cta: t('Pilih Paket Plus', 'Choose Plus'),
        features: [
          f('Semua isi paket Basic', 'Everything in Basic'),
          f('Modul semua mata pelajaran', 'Modules for all subjects'),
          f('Uji Kompetensi online', 'Online assessments'),
          f('Tryout bulanan + pembahasan', 'Monthly tryouts + discussion'),
          f('Ikut Tryout Bersama Rumbasha', 'Join the Rumbasha Joint Tryout'),
          f('Laporan mingguan ke orang tua', 'Weekly reports to parents'),
          f('Konsultasi pengajar 1x sebulan', 'Teacher consultation once a month')
        ]
      },
      {
        name: t('Premium', 'Premium'),
        desc: t(
          'Pendampingan paling lengkap dengan konsultasi rutin bersama pengajar.',
          'The most complete support with regular teacher consultations.'
        ),
        meta: t('Akses web & aplikasi · SD, SMP, SMA', 'Web & app access · SD, SMP, SMA'),
        price: 'Rp199.000',
        cta: t('Pilih Paket Premium', 'Choose Premium'),
        features: [
          f('Semua isi paket Plus', 'Everything in Plus'),
          f('Daily Quiz tanpa batas', 'Unlimited Daily Quiz'),
          f('Konsultasi pengajar 4x sebulan', 'Teacher consultations 4x a month'),
          f('Rencana belajar personal', 'Personal study plan'),
          f('Konsultasi pilih sekolah & jalur masuk', 'School & admission track guidance'),
          f('Prioritas respons admin', 'Priority admin response')
        ]
      }
    ],
    compare: [
      {
        label: t('Mata pelajaran', 'Subjects'),
        values: [
          t('Mapel inti', 'Core subjects'),
          t('Semua mapel', 'All subjects'),
          t('Semua mapel', 'All subjects')
        ]
      },
      {
        label: t('Daily Quiz', 'Daily Quiz'),
        values: [
          t('1 set / hari', '1 set / day'),
          t('1 set / hari', '1 set / day'),
          t('Tanpa batas', 'Unlimited')
        ]
      },
      { label: t('Modul pembelajaran', 'Learning modules'), values: [true, true, true] },
      {
        label: t('Report Quiz & grafik nilai', 'Quiz reports & score charts'),
        values: [true, true, true]
      },
      {
        label: t('Tryout bulanan + pembahasan', 'Monthly tryouts + discussion'),
        values: [false, true, true]
      },
      { label: t('Uji Kompetensi online', 'Online assessments'), values: [false, true, true] },
      { label: PARENT_REPORT, values: [MONTHLY, WEEKLY, WEEKLY] },
      {
        label: t('Konsultasi dengan pengajar', 'Teacher consultations'),
        values: ['—', t('1x / bulan', '1x / month'), t('4x / bulan', '4x / month')]
      }
    ]
  }
]

export const JOIN_STEPS = [
  {
    title: t('Pilih jenjang & paket', 'Choose a level & package'),
    body: t(
      'Tentukan jenjang dan paket yang sesuai. Admin siap bantu lewat WhatsApp.',
      'Pick the right level and package. Our admin is ready to help on WhatsApp.'
    )
  },
  {
    title: t('Ikut kelas trial gratis', 'Join a free trial class'),
    body: t(
      'Rasakan cara belajar di Rumbasha dulu sebelum mendaftar.',
      'Experience how Rumbasha teaches before registering.'
    )
  },
  {
    title: t('Daftar & mulai belajar', 'Register & start learning'),
    body: t(
      'Admin mengirim rincian biaya, jadwal, dan cabang. Murid langsung masuk kelas.',
      'Our admin sends the fees, schedule and branch details. Students join class right away.'
    )
  }
]

export const PRICING_FAQ = [
  {
    q: t('Bisakah pindah paket di tengah periode belajar?', 'Can I switch packages mid-period?'),
    a: t(
      'Bisa. Paket baru berlaku mulai periode berikutnya, dan admin akan membantu penyesuaian jadwalnya.',
      'Yes. The new package starts from the next period, and our admin will help adjust the schedule.'
    )
  },
  {
    q: t('Apakah biaya bisa dicicil?', 'Can the fees be paid in instalments?'),
    a: t(
      'Bisa. Paket semesteran dan tahunan dapat dibayar bertahap setiap bulan sesuai kesepakatan dengan admin.',
      'Yes. Semester and annual packages can be paid monthly as agreed with our admin.'
    )
  },
  {
    q: t('Apa saja metode pembayaran yang tersedia?', 'Which payment methods are available?'),
    a: t(
      'Transfer bank, virtual account, dan e-wallet. Rincian rekening dikirim admin bersama tagihan.',
      'Bank transfer, virtual account and e-wallets. Account details are sent by our admin with the invoice.'
    )
  },
  {
    q: t('Apakah ada kelas trial sebelum mendaftar?', 'Is there a trial class before registering?'),
    a: t(
      'Ada. Calon murid bisa ikut kelas trial gratis dan tes penempatan sebelum memilih paket.',
      'Yes. Prospective students can join a free trial class and placement test before choosing a package.'
    )
  },
  {
    q: t('Berapa jumlah murid dalam satu kelas?', 'How many students are in one class?'),
    a: t(
      'Kelas kelompok maksimal 15 murid supaya pengajar tetap bisa memperhatikan tiap anak.',
      'Group classes have at most 15 students so teachers can pay attention to every child.'
    )
  },
  {
    q: t('Kenapa biaya paket tidak dicantumkan di sini?', "Why aren't package fees listed here?"),
    a: t(
      'Biaya tatap muka menyesuaikan cabang, jadwal, dan jumlah pertemuan, jadi admin akan mengirim rincian yang paling sesuai setelah Anda memilih paket.',
      'Face-to-face fees depend on the branch, schedule and number of sessions, so our admin will send the most suitable details after you choose a package.'
    )
  }
]

export const PRICING_UI = {
  home: t('Beranda', 'Home'),
  crumb: t('Paket & Harga', 'Packages & Pricing'),
  chooseLabel: t('Pilih jenjang atau program', 'Choose a level or program'),
  featured: t('Paling banyak dipilih', 'Most popular'),
  perMonth: t('/bulan', '/month'),
  contents: t('Isi paket', 'Package contents'),
  compareTitle: t('Bandingkan paket', 'Compare packages'),
  feature: t('Fitur', 'Feature'),
  joinTitle: t('Cara bergabung', 'How to join'),
  joinIntro: t(
    'Tiga langkah dari pilih paket sampai mulai belajar di cabang.',
    'Three steps from choosing a package to learning at a branch.'
  ),
  faqTitle: t('Pertanyaan seputar paket', 'Questions about packages')
}
