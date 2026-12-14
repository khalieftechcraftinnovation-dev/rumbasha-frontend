// Konten beranda — diambil dari bundle situs asli. Teks { id, en }.

export const HERO = {
  eyebrow: { id: 'Learning Center • SD, SMP, & SMA', en: 'Learning Center • SD, SMP, & SMA' },
  title: {
    id: 'Sahabat Belajar Setia, Langkah Pasti ',
    en: 'A Loyal Study Companion, Sure Steps '
  },
  titleAccent: { id: 'Menggapai Asa', en: 'Toward Your Dreams' },
  desc: {
    id: 'Setia mendampingi setiap fase akademik dari SD hingga SMA. Rumbasha hadir untuk mengasah berpikir kritis, menanamkan pemahaman konsep yang mendalam, dan menuntun anak didik melangkah percaya diri menggapai masa depan cemerlang.',
    en: 'Faithfully accompanying every academic stage from primary to senior high school. Rumbasha sharpens critical thinking, builds deep conceptual understanding, and guides students to step confidently toward a bright future.'
  },
  primary: { id: 'Konsultasi Kurikulum', en: 'Curriculum Consultation' },
  secondary: { id: 'Lokasi Terdekat', en: 'Nearest Location' },
  imageAlt: {
    id: 'Dua siswa SMA tersenyum membawa buku dan tas',
    en: 'Two smiling high-school students carrying books and bags'
  },
  badgeLabel: { id: 'Murid Rumbasha lolos PTN', en: 'Rumbasha students in state universities' },
  avatars: [
    '/images/kisah-rizky.webp',
    '/images/kisah-dinda.webp',
    '/images/cta-siswi.webp',
    '/images/siswa-sd.webp'
  ]
}

export const PROMO = {
  endsIn: { id: 'Promo berakhir dalam', en: 'Promo ends in' },
  lead: {
    id: 'Ingin coba kelasnya dulu? Masukkan WhatsApp-mu dan nikmati:',
    en: 'Want to try a class first? Enter your WhatsApp number and enjoy:'
  },
  offer: {
    id: 'Free Trial Kelas + Diskon 30% Spesial Rumbasha!',
    en: 'Free Trial Class + 30% Rumbasha Special Discount!'
  },
  phoneLabel: { id: 'Nomor WhatsApp', en: 'WhatsApp number' },
  placeholder: '08xx xxxx xxxx',
  submit: { id: 'Klaim Sekarang', en: 'Claim Now' },
  thanks: {
    id: 'Terima kasih! Admin kami akan menghubungi via WhatsApp.',
    en: 'Thank you! Our admin will contact you on WhatsApp.'
  }
}

export const JENJANG_CARDS = [
  {
    icon: 'ujikom',
    title: { id: 'FONDASI KUAT SEJAK KELAS 4 SD', en: 'A STRONG FOUNDATION FROM GRADE 4' },
    cta: { id: 'LIHAT PROGRAM SD', en: 'SEE SD PROGRAM' }
  },
  {
    icon: 'graduation',
    title: {
      id: 'PERSIAPAN TKA DAN SELEKSI SMA FAVORIT',
      en: 'TKA AND TOP HIGH SCHOOL ADMISSION PREP'
    },
    cta: { id: 'LIHAT PROGRAM SMP', en: 'SEE SMP PROGRAM' }
  },
  {
    icon: 'modul',
    title: {
      id: 'KONSULTASI PILIH SMA DAN JALUR SPMB',
      en: 'GUIDANCE ON CHOOSING SMA AND SPMB TRACKS'
    },
    cta: { id: 'JADWALKAN KONSULTASI', en: 'BOOK A CONSULTATION' }
  }
]

export const SCHOOLS = {
  eyebrow: { id: 'Asal sekolah murid Rumbasha', en: "Our students' schools" },
  title: {
    id: 'Murid Rumbasha datang dari sekolah di ',
    en: 'Rumbasha students come from schools in '
  },
  titleAccent: { id: 'Bekasi dan Bogor', en: 'Bekasi and Bogor' },
  logos: [
    { name: 'SMAN 2 Bogor', src: '/images/logos/sman-2-bogor.webp', w: 78, h: 72 },
    { name: 'SMAN 13 Bekasi', src: '/images/logos/sman-13-bekasi.webp', w: 72, h: 72 },
    {
      name: 'SMAN 1 Cikarang Utara',
      src: '/images/logos/sman-1-cikarang-utara.webp',
      w: 72,
      h: 72
    },
    { name: 'SMAN 7 Bogor', src: '/images/logos/sman-7-bogor.webp', w: 68, h: 72 },
    { name: 'SMAN 8 Bogor', src: '/images/logos/sman-8-bogor.webp', w: 65, h: 72 },
    { name: 'SMA Korpri Bekasi', src: '/images/logos/sma-korpri-bekasi.webp', w: 72, h: 72 },
    { name: 'SMPN 44 Bekasi', src: '/images/logos/smpn-44-bekasi.webp', w: 72, h: 72 },
    { name: 'SD Negeri', src: '/images/logos/sd-negeri.webp', w: 72, h: 72 },
    { name: 'Al Azhar 8 Bekasi', src: '/images/logos/al-azhar-8-bekasi.webp', w: 72, h: 72 }
  ]
}

export const PROGRAM = {
  title: { id: 'Program belajar di ', en: 'Learning programs at ' },
  sub: {
    id: 'Pilih jenjang dulu, lalu lihat program yang tersedia.',
    en: 'Choose a level first, then see the available programs.'
  },
  tablist: { id: 'Jenjang', en: 'Level' },
  items: [
    {
      id: 'sd',
      tab: { id: 'Pra SD & SD', en: 'Pre-Primary & SD' },
      title: { id: 'Kelas 4-5-6 SD', en: 'Grades 4-5-6 (SD)' },
      description: {
        id: 'Program khusus untuk meningkatkan kemampuan dasar literasi dan numerasi serta bimbingan tugas sekolah siswa secara tuntas, menyenangkan, dan memotivasi.',
        en: 'A dedicated program to strengthen basic literacy and numeracy plus thorough, fun and motivating homework guidance.'
      },
      chips: [
        { id: 'Literasi dasar', en: 'Basic literacy' },
        { id: 'Numerasi', en: 'Numeracy' },
        { id: 'Bimbingan tugas sekolah', en: 'Homework guidance' }
      ],
      photo: {
        src: '/images/siswa-sd.webp',
        alt: {
          id: 'Siswa SD berseragam merah putih tersenyum',
          en: 'Smiling primary student in a red and white uniform'
        },
        width: 298,
        height: 370,
        pos: { right: '52px', top: '-10px', width: '298px' }
      },
      palette: {
        from: '#ff4f7b',
        mid: '#f2234f',
        to: '#d9143a',
        bubble: '#ff8fa8',
        bubbleSoft: '#ffc2cf',
        accent: '#ff6a8c'
      },
      wash: 'rgb(176 11 44 / 0.16)'
    },
    {
      id: 'smp',
      tab: { id: 'SMP', en: 'SMP' },
      title: { id: 'Kelas 7-8-9 SMP', en: 'Grades 7-8-9 (SMP)' },
      description: {
        id: 'Kuatkan nilai sekolah sejak kelas 7, lalu siapkan TKA dan seleksi masuk SMA favorit lewat modul bertahap, tryout berkala, dan pembahasan soal sampai paham.',
        en: 'Strengthen school grades from grade 7, then prepare for TKA and top high-school admission through step-by-step modules, regular tryouts, and thorough problem discussions.'
      },
      chips: [
        { id: 'Kelas Reguler', en: 'Regular Class' },
        { id: 'Persiapan TKA', en: 'TKA Preparation' },
        { id: 'Kelas Privat 1-on-1', en: '1-on-1 Private Class' }
      ],
      photo: {
        src: '/images/aktivitas/r2-6.webp',
        alt: {
          id: 'Dua siswa SMP memegang map hasil tes',
          en: 'Two junior-high students holding test result folders'
        },
        width: 520,
        height: 259,
        pos: { right: '-40px', bottom: '0px', width: '520px' }
      },
      palette: {
        from: '#6f78ff',
        mid: '#4349d7',
        to: '#2b2fa8',
        bubble: '#9ea4ff',
        bubbleSoft: '#c9ccff',
        accent: '#7c83ff'
      },
      wash: 'rgb(43 47 168 / 0.14)'
    },
    {
      id: 'sma',
      tab: { id: 'SMA', en: 'SMA' },
      title: { id: 'Kelas 10-11-12 SMA', en: 'Grades 10-11-12 (SMA)' },
      description: {
        id: 'Jaga nilai rapor sejak kelas 10, lalu siapkan TKA dan seleksi masuk PTN bersama pengajar berpengalaman dan simulasi ujian yang rutin.',
        en: 'Keep report-card grades strong from grade 10, then prepare for TKA and state-university admission with experienced teachers and regular exam simulations.'
      },
      chips: [
        { id: 'Kelas Reguler', en: 'Regular Class' },
        { id: 'Intensif PTN', en: 'University Intensive' },
        { id: 'Kelas Privat 1-on-1', en: '1-on-1 Private Class' }
      ],
      photo: {
        src: '/images/aktivitas/r2-4.webp',
        alt: {
          id: 'Empat siswa SMA belajar bersama di depan laptop',
          en: 'Four senior-high students studying together at a laptop'
        },
        width: 560,
        height: 279,
        pos: { right: '-30px', bottom: '0px', width: '560px' }
      },
      palette: {
        from: '#ffb347',
        mid: '#f78433',
        to: '#e05f05',
        bubble: '#ffc58f',
        bubbleSoft: '#ffe1c2',
        accent: '#ff9d4d'
      },
      wash: 'rgb(224 95 5 / 0.14)'
    }
  ]
}

export const BENEFIT = {
  banner: {
    id: 'Rumbasha membantu anak Anda unggul, dari SD sampai SMA favorit.',
    en: 'Rumbasha helps your child excel, from primary school to a top senior high.'
  },
  intro: {
    id: 'Program belajar Rumbasha dirancang supaya anak memahami materi, bukan sekadar menghafal. Manfaatnya terasa di rapor, saat TKA, sampai seleksi masuk SMA.',
    en: 'Rumbasha programs are designed so children understand the material instead of memorising it. The benefits show in report cards, the TKA, and senior-high admission.'
  },
  prev: { id: 'Slide sebelumnya', en: 'Previous slide' },
  next: { id: 'Slide berikutnya', en: 'Next slide' },
  goTo: { id: 'Ke slide', en: 'Go to slide' },
  items: [
    {
      title: {
        id: 'RUMBASHA MEMBANGUN KEBIASAAN BELAJAR YANG KONSISTEN',
        en: 'RUMBASHA BUILDS CONSISTENT STUDY HABITS'
      },
      body: {
        id: 'Latihan rutin sedikit demi sedikit membuat anak terbiasa belajar mandiri. Nilai di sekolah naik, dan peluang diterima di SMA favorit makin terbuka.',
        en: 'Small, regular practice helps children get used to studying independently. School grades rise, and the chance of getting into a top high school grows.'
      },
      image: '/images/fasilitas-kelas.webp'
    },
    {
      title: {
        id: 'TES PENEMPATAN GRATIS UNTUK TITIK MULAI YANG TEPAT',
        en: 'FREE PLACEMENT TEST FOR THE RIGHT STARTING POINT'
      },
      body: {
        id: 'Setiap murid memulai dari level yang sesuai kemampuannya, jadi tidak ada yang tertinggal atau bosan karena materinya terlalu mudah.',
        en: 'Every student starts at the level that matches their ability, so no one falls behind or gets bored because the material is too easy.'
      },
      image: '/images/aktivitas/r1-2.webp'
    },
    {
      title: {
        id: 'TRYOUT TKA BERKALA DENGAN PEMBAHASAN TUNTAS',
        en: 'REGULAR TKA TRYOUTS WITH THOROUGH DISCUSSION'
      },
      body: {
        id: 'Simulasi ujian rutin melatih ketenangan dan kecepatan mengerjakan soal. Setiap soal dibahas sampai anak benar-benar paham.',
        en: 'Regular exam simulations train calmness and speed. Every question is discussed until the child truly understands it.'
      },
      image: '/images/aktivitas/r1-5.webp'
    },
    {
      title: {
        id: 'LAPORAN PERKEMBANGAN RUTIN UNTUK ORANG TUA',
        en: 'REGULAR PROGRESS REPORTS FOR PARENTS'
      },
      body: {
        id: 'Perkembangan murid dilaporkan otomatis ke orang tua setiap minggu, sehingga orang tua tahu kapan anak perlu dukungan tambahan.',
        en: "Students' progress is reported to parents automatically every week, so parents know when their child needs extra support."
      },
      image: '/images/aktivitas/r2-3.webp'
    }
  ]
}

export const ACCEPTED = {
  eyebrow: { id: 'Bukti, bukan janji', en: 'Proof, not promises' },
  title: {
    id: 'Ribuan murid Rumbasha sudah duduk di SMA favoritnya',
    en: 'Thousands of Rumbasha students now sit in their favourite high schools'
  },
  note: {
    id: 'Angka diterima dihitung dari data alumni setiap tahun ajaran, bukan perkiraan.',
    en: 'Acceptance figures are calculated from alumni data every school year, not estimates.'
  },
  stats: [
    {
      icon: 'graduation',
      value: 2130,
      format: 'thousands',
      suffix: '',
      label: { id: 'Masuk SMA favorit 2026', en: 'Top high schools 2026' },
      accent: true
    },
    {
      icon: 'chart',
      value: 87,
      format: 'plain',
      suffix: '%',
      label: { id: 'Diterima di pilihan pertama', en: 'Accepted at first choice' }
    },
    {
      icon: 'alumni',
      value: 12,
      format: 'plain',
      suffix: 'rb+',
      label: { id: 'Alumni Rumbasha', en: 'Rumbasha alumni' },
      suffixEn: 'k+'
    },
    {
      icon: 'location',
      value: 18,
      format: 'plain',
      suffix: '',
      label: { id: 'Cabang di 6 kota', en: 'Branches in 6 cities' }
    }
  ],
  row1: [
    {
      name: 'Abdi D.',
      school: 'SMAN 1 Depok',
      branch: 'Rumbasha Bandung',
      photo: '/images/alumni/abdi-d-1.webp'
    },
    {
      name: 'Abdi D.',
      school: 'SMAN 8 Bandung',
      branch: 'Rumbasha Bandung',
      photo: '/images/alumni/abdi-d-2.webp'
    },
    {
      name: 'Eryana L.',
      school: 'SMAN 81 Jakarta',
      branch: 'Rumbasha Jakarta',
      photo: '/images/alumni/eryana-l.webp'
    },
    {
      name: 'Farrel H.',
      school: 'SMAN 3 Bandung',
      branch: 'Rumbasha Bandung',
      photo: '/images/alumni/farrel-h.webp'
    },
    {
      name: 'Dominiko A.',
      school: 'SMAN 70 Jakarta',
      branch: 'Rumbasha Jakarta',
      photo: '/images/alumni/dominiko-a.webp'
    },
    {
      name: 'Nisrina D.',
      school: 'SMAN 24 Bandung',
      branch: 'Rumbasha Bandung',
      photo: '/images/alumni/nisrina-d.webp'
    }
  ],
  row2: [
    {
      name: 'Razka A.',
      school: 'SMAN 68 Jakarta',
      branch: 'Rumbasha Jakarta',
      photo: '/images/alumni/razka-a.webp'
    },
    {
      name: 'Zamzama F.',
      school: 'SMAN 3 Bandung',
      branch: 'Rumbasha Bandung',
      photo: '/images/alumni/zamzama-f.webp'
    },
    {
      name: 'Nada A.',
      school: 'SMAN 8 Jakarta',
      branch: 'Rumbasha Jakarta',
      photo: '/images/alumni/nada-a.webp'
    },
    {
      name: 'Rian P.',
      school: 'SMAN 5 Bandung',
      branch: 'Rumbasha Bandung',
      photo: '/images/alumni/rian-p.webp'
    },
    {
      name: 'Bunga P.',
      school: 'SMAN 28 Jakarta',
      branch: 'Rumbasha Jakarta',
      photo: '/images/alumni/bunga-p.webp'
    },
    {
      name: 'Fathur Q.',
      school: 'SMAN 2 Bandung',
      branch: 'Rumbasha Bandung',
      photo: '/images/alumni/fathur-q.webp'
    }
  ]
}

export const STORY = {
  title: { id: 'Cerita dari kelas ', en: 'Stories from the ' },
  titleAccent: { id: 'Rumbasha', en: 'Rumbasha classroom' },
  mainTitle: {
    id: 'Lihat Cara Rumbasha Membantu Anak Belajar',
    en: 'See How Rumbasha Helps Children Learn'
  },
  mainAlt: { id: 'Murid mengangkat tangan di kelas', en: 'Students raising their hands in class' },
  mainImage: '/images/video-utama.webp',
  placeholder: {
    id: 'Video akan dipasang di sini (placeholder wireframe).',
    en: 'The video will be placed here (wireframe placeholder).'
  },
  close: { id: 'Tutup video', en: 'Close video' },
  storyPrefix: { id: 'Kisah', en: 'Story of' },
  illustration: {
    id: 'Ilustrasi {name}, murid Rumbasha',
    en: 'Illustration of {name}, a Rumbasha student'
  },
  items: [
    {
      name: 'Rizky',
      subtitle: { id: 'Kisah Sukses Murid Rumbasha', en: 'Rumbasha Student Success Story' },
      image: '/images/kisah-rizky.webp'
    },
    {
      name: 'Dinda',
      subtitle: { id: 'Kisah Sukses Murid Rumbasha', en: 'Rumbasha Student Success Story' },
      image: '/images/kisah-dinda.webp'
    }
  ]
}

export const ACTIVITY = {
  title: { id: 'Aktivitas belajar di ', en: 'Learning activities at ' },
  alt: { id: 'Kegiatan belajar di Rumbasha', en: 'Learning activities at Rumbasha' },
  photos: [
    { src: '/images/aktivitas/r1-1.webp', x: -116, y: 30, w: 290, h: 196, rot: -4, row: 1 },
    { src: '/images/aktivitas/r1-2.webp', x: 205, y: 16, w: 300, h: 206, rot: 3, row: 1 },
    { src: '/images/fasilitas-kelas.webp', x: 556, y: 14, w: 340, h: 230, rot: -2, row: 1 },
    { src: '/images/aktivitas/r1-4.webp', x: 935, y: 22, w: 300, h: 206, rot: -3, row: 1 },
    {
      src: '/images/aktivitas/r1-5.webp',
      x: 1262,
      y: 38,
      w: 230,
      h: 230,
      rot: 4,
      row: 1,
      tint: true
    },
    {
      src: '/images/aktivitas/r2-1.webp',
      x: -74,
      y: 290,
      w: 236,
      h: 166,
      rot: -3,
      row: 2,
      tint: true
    },
    { src: '/images/aktivitas/r2-2.webp', x: 184, y: 304, w: 236, h: 166, rot: 3, row: 2 },
    { src: '/images/aktivitas/r2-3.webp', x: 442, y: 290, w: 236, h: 166, rot: -3, row: 2 },
    {
      src: '/images/aktivitas/r2-4.webp',
      x: 700,
      y: 304,
      w: 236,
      h: 166,
      rot: 3,
      row: 2,
      tint: true
    },
    { src: '/images/aktivitas/r2-5.webp', x: 958, y: 290, w: 236, h: 166, rot: -3, row: 2 },
    {
      src: '/images/aktivitas/r2-6.webp',
      x: 1216,
      y: 304,
      w: 236,
      h: 166,
      rot: 3,
      row: 2,
      tint: true
    }
  ]
}

export const APP = {
  eyebrow: { id: 'Aplikasi Rumbasha', en: 'Rumbasha App' },
  title: { id: 'Lanjutkan belajar di aplikasi ', en: 'Keep learning in the ' },
  titleAccent: { id: 'Rumbasha', en: 'Rumbasha app' },
  desc: {
    id: 'Belajar tidak berhenti di ruang kelas. Lewat aplikasi Rumbasha, murid bisa membuka lagi modul terakhir, latihan soal harian, ikut tryout, dan memantau peringkatnya dari rumah.',
    en: "Learning doesn't stop in the classroom. With the Rumbasha app, students can reopen their latest module, do daily practice, join tryouts, and track their ranking from home."
  },
  features: [
    {
      icon: 'modul',
      title: { id: 'Modul pembelajaran', en: 'Learning modules' },
      body: { id: 'Materi per bab, bisa diulang', en: 'Chapter-by-chapter, repeatable' }
    },
    {
      icon: 'daily',
      title: { id: 'Daily Quiz', en: 'Daily Quiz' },
      body: { id: 'Latihan singkat setiap hari', en: 'Short practice every day' }
    },
    {
      icon: 'ujikom',
      title: { id: 'Uji Kom & Tryout', en: 'Assessments & Tryouts' },
      body: { id: 'Simulasi ujian secara online', en: 'Online exam simulations' }
    },
    {
      icon: 'trophy',
      title: { id: 'Peringkat & poin', en: 'Rankings & points' },
      body: { id: 'Pantau progres belajar murid', en: "Track students' learning progress" }
    }
  ],
  cta: { id: 'Coba Quiz Trial Gratis', en: 'Try the Free Trial Quiz' },
  note: {
    id: 'Masuk dengan akun murid yang didapat saat mendaftar di Rumbasha.',
    en: 'Sign in with the student account you receive when registering at Rumbasha.'
  },
  screenAlt: {
    id: 'Tampilan beranda siswa di aplikasi Rumbasha',
    en: 'Student home screen in the Rumbasha app'
  },
  dailyTitle: { id: 'Daily Quiz hari ini', en: "Today's Daily Quiz" },
  dailySub: { id: '2x gratis · 10 soal', en: '2x free · 10 questions' },
  rankTitle: { id: 'Peringkat #12', en: 'Rank #12' },
  rankSub: { id: 'Naik 3 peringkat', en: 'Up 3 places' }
}

export const BRANCHES = {
  title: { id: 'Temukan Cabang Terdekat di Kotamu', en: 'Find the Nearest Branch in Your City' },
  mapTitle: { id: 'Peta', en: 'Map of' },
  items: [
    {
      name: 'Bekasi - Rumbasha Bekasi',
      address: 'Jl. Raya Narogong No. 12, Bekasi, Jawa Barat 17115',
      photo: '/images/fasilitas-kelas.webp',
      query: 'Jl. Raya Narogong, Bekasi, Jawa Barat'
    },
    {
      name: 'Bogor - Rumbasha Bogor',
      address: 'Jl. Raya Pajajaran No. 25, Bogor, Jawa Barat 16143',
      photo: '/images/aktivitas/r1-2.webp',
      query: 'Jl. Raya Pajajaran, Bogor, Jawa Barat'
    }
  ]
}
