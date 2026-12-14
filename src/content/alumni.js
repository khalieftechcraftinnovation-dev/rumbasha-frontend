// Konten halaman Kisah Alumni (/alumni) dan detail kisah (/alumni/:slug). Teks { id, en }.
import { ACCEPTED } from './home'

const t = (id, en) => ({ id, en })

export const SCHOOL_LOGOS = {
  'SMAN 3 Bandung': '/images/logos/sman-3-bandung.webp',
  'SMAN 5 Bandung': '/images/logos/sman-5-bandung.webp',
  'SMAN 8 Bandung': '/images/logos/sman-8-bandung.webp',
  'SMAN 8 Jakarta': '/images/logos/sman-8-jakarta.webp',
  'SMAN 28 Jakarta': '/images/logos/sman-28-jakarta.webp',
  'SMAN 68 Jakarta': '/images/logos/sman-68-jakarta.webp',
  'SMAN 70 Jakarta': '/images/logos/sman-70-jakarta.webp',
  'SMAN 81 Jakarta': '/images/logos/sman-81-jakarta.webp'
}

const QUOTES = [
  t(
    'Kelasnya kecil, jadi kalau belum paham tinggal tanya. Gurunya sabar jelasin sampai benar-benar ngerti.',
    "The class is small, so if I don't get it I just ask. The teacher patiently explains until I really understand."
  ),
  t(
    'Tryout bulanannya bikin aku tahu persis bagian mana yang masih lemah, jadi belajarnya nggak asal-asalan.',
    'The monthly tryouts showed me exactly where I was weak, so my studying became focused.'
  ),
  t(
    'Aplikasinya enak dipakai di rumah. Daily Quiz tiap hari bikin belajar jadi kebiasaan.',
    'The app is great to use at home. The Daily Quiz turned studying into a habit.'
  ),
  t(
    'Dulu bingung milih SMA dan jalurnya. Konsultasi di Rumbasha bikin aku dan orang tua yakin sama pilihan itu.',
    'I used to be confused about which senior high and admission track to choose. Consultation at Rumbasha made my parents and me confident.'
  ),
  t(
    'Pembahasan soalnya runtut, dari konsep dulu baru latihan. Matematika yang tadinya menakutkan jadi terasa masuk akal.',
    'Explanations are structured: concepts first, then practice. Math that used to scare me now makes sense.'
  ),
  t(
    'Temannya seru, suasananya santai tapi tetap serius belajar. Aku jadi semangat datang ke kelas.',
    "Friends are fun and the vibe is relaxed but still serious. I'm excited to come to class."
  ),
  t(
    'Laporan mingguan ke orang tua bikin aku lebih disiplin. Nggak enak kalau progresnya jalan di tempat.',
    'Weekly reports to my parents made me more disciplined. It feels bad if my progress stalls.'
  ),
  t(
    'Latihan soal TKA-nya mirip sama yang keluar waktu ujian, jadi pas hari H aku sudah terbiasa.',
    'The TKA practice questions were similar to the real exam, so I was ready on the day.'
  ),
  t(
    'Dari rapor yang biasa saja, pelan-pelan nilaiku naik karena dibimbing step by step.',
    'From an average report card, my grades slowly rose thanks to step-by-step guidance.'
  ),
  t(
    'Gurunya nggak cuma ngajarin materi, tapi juga ngasih tahu cara belajar yang cocok buat aku.',
    "The teacher didn't just teach the material, but also showed me the study method that suits me."
  ),
  t(
    'Aku datang dengan target satu SMA. Sekarang target itu sudah jadi seragamku.',
    'I came with one senior high as my target. Now that target is my uniform.'
  ),
  t(
    'Kalau ada materi yang ketinggalan, bisa diulang lewat modul di aplikasi. Jadi nggak pernah merasa tertinggal.',
    'If I miss a lesson, I can review it through the app modules. I never feel left behind.'
  )
]

export const TESTIMONIALS = [...ACCEPTED.row1, ...ACCEPTED.row2].map((a, i) => ({
  ...a,
  quote: QUOTES[i % QUOTES.length]
}))

export const BRANCH_FILTERS = [
  'Semua',
  ...Array.from(new Set(TESTIMONIALS.map((a) => a.branch.replace('Rumbasha ', ''))))
]

export const FEATURED_STORIES = [
  {
    name: 'Rizky Pratama',
    headline: t(
      'Dari skor tes awal 62, kini berseragam SMAN 3 Bandung',
      'From an initial test score of 62 to wearing the SMAN 3 Bandung uniform'
    ),
    school: t('SMAN 3 Bandung', 'SMAN 3 Bandung'),
    image: '/images/kisah-rizky.webp',
    href: '/alumni/rizky'
  },
  {
    name: 'Dinda',
    headline: t(
      'Belajar dengan nyaman, lalu berani mengejar Ilmu Komunikasi',
      'Learning comfortably, then daring to pursue Communication Studies'
    ),
    school: t('Murid Rumbasha', 'Rumbasha student'),
    image: '/images/kisah-dinda.webp',
    href: null
  }
]

export const ALUMNI_UI = {
  home: t('Beranda', 'Home'),
  crumb: t('Kisah Alumni', 'Alumni Stories'),
  eyebrow: t('Bukti, bukan janji', 'Proof, not promises'),
  titleA: t('Kisah alumni ', 'Inspiring stories of '),
  titleAccent: t('Rumbasha', 'Rumbasha'),
  titleB: t(' yang menginspirasi', ' alumni'),
  intro: t(
    'Dari bingung memilih SMA sampai diterima di sekolah impian. Dengarkan cerita mereka langsung.',
    'From being unsure which senior high to choose to getting into their dream school. Hear their stories first-hand.'
  ),
  illustration: t('Ilustrasi', 'Illustration of'),
  readStory: t('Baca kisahnya', 'Read the story'),
  comingSoon: t('Segera hadir', 'Coming soon'),
  testimonialsA: t('Kata mereka tentang ', 'What they say about '),
  filterLabel: t('Filter cabang', 'Filter by branch'),
  all: t('Semua', 'All')
}

/* ---------- Detail kisah ---------- */

export const STORY_UI = {
  crumbParent: t('Kisah Sukses', 'Success Stories'),
  eyebrow: t('Kisah sukses murid', 'Student success story'),
  watch: t('Tonton kisahnya', 'Watch the story'),
  acceptedAt: t('Diterima di', 'Accepted at'),
  scoreTitle: t('Perkembangan skor tryout', 'Tryout score progress'),
  programEyebrow: t('Program yang diikuti', 'Program taken'),
  seePackage: t('Lihat paket ini', 'See this package'),
  othersTitle: t('Kisah murid lainnya', 'More student stories'),
  seeAll: t('Lihat semua kisah', 'See all stories'),
  readStory: t('Baca kisahnya', 'Read the story'),
  soonTitle: t('Kisah ini segera hadir', 'This story is coming soon'),
  soonBody: t(
    'Kami sedang menyiapkan cerita lengkapnya. Sementara itu, baca kisah alumni lainnya.',
    "We're preparing the full story. Meanwhile, read other alumni stories."
  ),
  back: t('Kembali ke Kisah Alumni', 'Back to Alumni Stories')
}

export const STORIES = {
  rizky: {
    name: 'Rizky Pratama',
    firstName: 'Rizky',
    image: '/images/kisah-rizky.webp',
    imageAlt: t(
      'Ilustrasi Rizky Pratama memegang buku',
      'Illustration of Rizky Pratama holding a book'
    ),
    meta: t(
      'Alumni SMPN 5 Bandung · Rumbasha Bandung · Angkatan 2026',
      'SMPN 5 Bandung alumnus · Rumbasha Bandung · Class of 2026'
    ),
    accepted: {
      logo: '/images/logos/sman-3-bandung.webp',
      logoAlt: t('Logo SMA Negeri 3 Bandung', 'SMA Negeri 3 Bandung logo'),
      school: 'SMA Negeri 3 Bandung',
      badge: t('Jalur Prestasi 2026', 'Achievement Track 2026')
    },
    stats: [
      {
        value: '91,5',
        valueEn: '91.5',
        label: t('Nilai rata-rata TKA', 'Average TKA score'),
        highlight: true
      },
      { value: '+23', label: t('Kenaikan skor tryout', 'Tryout score increase') },
      {
        value: '14 bln',
        valueEn: '14 mo',
        label: t('Belajar di Rumbasha', 'Studying at Rumbasha')
      },
      { value: 'Top 5%', label: t('Tryout TKA Rumbasha', 'Rumbasha TKA Tryout') }
    ],
    quote: t(
      '“Dulu aku paling takut sama matematika. Di Rumbasha aku diajari pelan-pelan dari dasar, sampai akhirnya berani daftar ke SMAN 3 Bandung sebagai pilihan pertama.”',
      '“I used to be most afraid of math. At Rumbasha I was taught slowly from the basics, until I finally dared to apply to SMAN 3 Bandung as my first choice.”'
    ),
    journeyTitle: t('Perjalanan belajar Rizky', "Rizky's learning journey"),
    journeyIntro: t(
      'Dari tes penempatan di kelas 8 sampai pengumuman SPMB, ini tahapan yang Rizky lalui selama 14 bulan.',
      'From the placement test in grade 8 to the SPMB announcement, these are the stages Rizky went through over 14 months.'
    ),
    journey: [
      {
        date: t('Mei 2025', 'May 2025'),
        title: t('Tes penempatan', 'Placement test'),
        body: t(
          'Skor awal 62 dari 100. Kelemahan utama ada di Matematika dan Bahasa Inggris.',
          'Initial score 62 out of 100. The main weaknesses were Math and English.'
        )
      },
      {
        date: t('Jul 2025 – Jan 2026', 'Jul 2025 – Jan 2026'),
        title: t('Kelas Intensif SMA Favorit', 'Top High School Intensive Class'),
        body: t(
          'Kelas maksimal 15 murid, 3x seminggu. Di rumah lanjut modul dan Daily Quiz lewat aplikasi.',
          'Classes of at most 15 students, 3x a week. At home he continued with modules and the Daily Quiz in the app.'
        )
      },
      {
        date: t('Jan – Mar 2026', 'Jan – Mar 2026'),
        title: t('Tryout TKA bertahap', 'Step-by-step TKA tryouts'),
        body: t(
          'Ikut 6 kali tryout TKA. Skor naik dari 68 di TO #1 menjadi 91 di TO #6.',
          'Took 6 TKA tryouts. His score rose from 68 in TO #1 to 91 in TO #6.'
        )
      },
      {
        date: t('Jun 2026', 'Jun 2026'),
        title: t('Diterima di SMA favorit', 'Accepted at a top high school'),
        body: t(
          'Diterima di SMAN 3 Bandung lewat jalur prestasi, sesuai pilihan pertamanya.',
          'Accepted at SMAN 3 Bandung through the achievement track, his first choice.'
        )
      }
    ],
    scores: [68, 72, 77, 75, 84, 91],
    scoreSub: t('6 tryout TKA Rumbasha · skala 0–100', '6 Rumbasha TKA tryouts · scale 0–100'),
    scoreBadge: t('+23 sejak TO #1', '+23 since TO #1'),
    program: {
      name: t('Intensif SMA Favorit', 'Top High School Intensive'),
      meta: t('Kelas 9 SMP · Rumbasha Bandung', 'Grade 9 SMP · Rumbasha Bandung'),
      features: [
        t('Kelas tatap muka 3x seminggu', 'Face-to-face classes 3x a week'),
        t('Tryout TKA bulanan + pembahasan', 'Monthly TKA tryouts + discussion'),
        t('Konsultasi pilih SMA & jalur SPMB', 'SMA & SPMB track guidance'),
        t('Laporan mingguan ke orang tua', 'Weekly reports to parents'),
        t('Akses penuh aplikasi Rumbasha', 'Full access to the Rumbasha app')
      ],
      href: '/pricing?jenjang=smp'
    },
    parent: {
      quote: t(
        'Rumbasha rutin kirim laporan perkembangan setiap minggu, jadi kami tahu persis bagian mana yang perlu dibantu di rumah. Rizky juga jadi lebih disiplin belajar sendiri.',
        'Rumbasha sends progress reports every week, so we know exactly which parts need help at home. Rizky has also become more disciplined studying on his own.'
      ),
      initials: 'RK',
      name: 'Ibu Rina Kusuma',
      role: t('Orang tua Rizky', "Rizky's parent")
    },
    others: [
      {
        name: 'Nada A.',
        meta: 'SMAN 8 Jakarta  ·  Rumbasha Jakarta',
        photo: '/images/alumni/nada-a.webp',
        body: t(
          'Dari nilai rapor pas-pasan, Nada diterima di SMAN 8 Jakarta setelah ikut kelas Reguler sejak kelas 8.',
          'From a so-so report card, Nada got into SMAN 8 Jakarta after joining the Regular class from grade 8.'
        )
      },
      {
        name: 'Farrel H.',
        meta: 'SMAN 5 Bandung  ·  Rumbasha Bandung',
        photo: '/images/alumni/farrel-h.webp',
        body: t(
          'Farrel belajar di Rumbasha sejak kelas 5 SD dan naik 20 poin di tryout TKA dalam 6 bulan terakhir.',
          'Farrel has studied at Rumbasha since grade 5 and gained 20 points in TKA tryouts over the last 6 months.'
        )
      },
      {
        name: 'Razka A.',
        meta: 'SMAN 68 Jakarta  ·  Rumbasha Jakarta',
        photo: '/images/alumni/razka-a.webp',
        body: t(
          'Konsultasi jalur SPMB bikin orang tua Razka yakin memilih jalur prestasi, dan tryout bulanan menjaga ritmenya.',
          "SPMB track guidance gave Razka's parents confidence to choose the achievement track, and monthly tryouts kept his rhythm."
        )
      }
    ]
  }
}

// Slug lama/alias -> slug kanonik
export const STORY_ALIASES = { 'rizky-pratama': 'rizky' }
// Kisah yang ada di daftar tetapi belum dipublikasikan
export const UPCOMING_STORIES = ['dinda']
