// Konten bersama (navigasi, footer, FAQ, kontak). Teks { id, en } — id = teks asli situs.

// Tanpa cadangan: nomor yang lupa diisi lebih baik terlihat rusak daripada diam-diam salah nomor
export const WA_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER ?? ''
export const WA_URL = `https://wa.me/${WA_NUMBER}`

export const NAV_ITEMS = [
  { key: 'program', label: { id: 'Program', en: 'Programs' }, href: '/#program', hasMenu: true },
  {
    key: 'activities',
    label: { id: 'Suasana & Aktivitas', en: 'Atmosphere & Activities' },
    href: '/#fasilitas'
  },
  { key: 'pricing', label: { id: 'Paket Belajar', en: 'Learning Packages' }, href: '/pricing' },
  { key: 'branches', label: { id: 'Cabang', en: 'Branches' }, href: '/#cabang' },
  { key: 'alumni', label: { id: 'Alumni', en: 'Alumni' }, href: '/alumni' },
  { key: 'faq', label: { id: 'FAQ', en: 'FAQ' }, href: '/#faq' }
]

// Submenu Program (status "Segera" seperti di situs asli; tautan ke halaman /program/:level)
export const PROGRAM_MENU = [
  { key: 'prasd', label: { id: 'Pra SD', en: 'Pre-Primary' } },
  { key: 'sd', label: { id: 'SD', en: 'Primary' } },
  { key: 'smp', label: { id: 'SMP', en: 'Junior High' } },
  { key: 'sma', label: { id: 'SMA', en: 'Senior High' } }
]

export const UI = {
  soon: { id: 'Segera', en: 'Soon' },
  login: { id: 'Login', en: 'Login' },
  contactUs: { id: 'Hubungi Kami', en: 'Contact Us' },
  openMenu: { id: 'Buka menu', en: 'Open menu' },
  mainNav: { id: 'Utama', en: 'Main' },
  promoTitle: { id: 'Promo Rumbasha', en: 'Rumbasha Promo' },
  promoText: {
    id: 'Free Trial + Diskon 30% Semua Jenjang SD, SMP & SMA!',
    en: 'Free Trial + 30% Off for All Levels: SD, SMP & SMA!'
  },
  claimNow: { id: 'Klaim Sekarang', en: 'Claim Now' },
  chatAdmin: { id: 'Chat Admin', en: 'Chat Admin' },
  chatAdminWa: { id: 'Chat Admin via WhatsApp', en: 'Chat with Admin on WhatsApp' },
  registerNow: { id: 'Daftar Sekarang', en: 'Register Now' }
}

export const FAQ_ITEMS = [
  {
    q: {
      id: 'Apa bedanya Rumbasha dengan bimbel lain?',
      en: 'How is Rumbasha different from other tutoring centres?'
    },
    a: {
      id: 'Kelas kami maksimal 15 murid, ada klinik PR tanpa biaya tambahan, dan perkembangan murid dilaporkan otomatis ke orang tua setiap minggu.',
      en: 'Our classes have at most 15 students, there is a free homework clinic, and progress is reported to parents automatically every week.'
    }
  },
  {
    q: {
      id: 'Berapa biaya belajar di Rumbasha?',
      en: 'How much does it cost to study at Rumbasha?'
    },
    a: {
      id: 'Biaya mengikuti jenjang dan jenis paket (Reguler, Persiapan TKA, atau Privat). Pilih jenjang di bagian Program, lalu tanyakan rincian biaya dan jadwal ke admin lewat WhatsApp.',
      en: 'Fees depend on the level and package type (Regular, TKA Preparation, or Private). Pick a level in the Programs section, then ask our admin on WhatsApp for fees and schedules.'
    }
  },
  {
    q: { id: 'Apakah biaya bisa dicicil?', en: 'Can the fees be paid in instalments?' },
    a: {
      id: 'Bisa. Paket semesteran dan tahunan dapat dibayar bertahap setiap bulan. Admin akan membantu menyusun jadwal cicilan saat pendaftaran.',
      en: 'Yes. Semester and annual packages can be paid monthly. Our admin will help set up the instalment schedule during registration.'
    }
  },
  {
    q: {
      id: 'Apakah ada kelas uji coba sebelum mendaftar?',
      en: 'Is there a trial class before registering?'
    },
    a: {
      id: 'Ada. Calon murid bisa ikut kelas trial gratis dan tes penempatan dulu, jadi orang tua bisa melihat cara belajarnya sebelum memutuskan.',
      en: 'Yes. Prospective students can join a free trial class and placement test first, so parents can see how we teach before deciding.'
    }
  },
  {
    q: {
      id: 'Untuk jenjang apa saja kelas tersedia?',
      en: 'Which levels are classes available for?'
    },
    a: {
      id: 'Kelas tersedia untuk Pra SD dan SD (kelas 4–6), SMP (kelas 7–9), serta SMA (kelas 10–12), termasuk persiapan TKA dan seleksi masuk SMA/PTN.',
      en: 'Classes are available for Pre-Primary and Primary (grades 4–6), Junior High (grades 7–9) and Senior High (grades 10–12), including TKA and SMA/university entrance preparation.'
    }
  },
  {
    q: {
      id: 'Bagaimana latar belakang pengajar Rumbasha?',
      en: 'What is the background of Rumbasha teachers?'
    },
    a: {
      id: 'Pengajar Rumbasha lulusan perguruan tinggi negeri dengan pengalaman mengajar minimal dua tahun, dan rutin mengikuti pelatihan metode belajar dari tim akademik.',
      en: 'Rumbasha teachers graduated from state universities, have at least two years of teaching experience, and regularly attend teaching-method training from our academic team.'
    }
  }
]

export const FAQ_UI = {
  eyebrow: { id: 'FAQ', en: 'FAQ' },
  title: { id: 'Paling sering ditanyakan', en: 'Frequently asked questions' },
  desc: {
    id: 'Belum menemukan jawabannya? Tim admin kami siap membantu setiap hari.',
    en: "Can't find your answer? Our admin team is ready to help every day."
  }
}

export const FOOTER = {
  tagline: {
    id: 'Bimbingan belajar untuk murid SD dan SMP, fokus mengantar murid lolos ke SMA favorit.',
    en: 'Tutoring for primary and junior high students, focused on getting them into their favourite senior high school.'
  },
  columns: [
    {
      title: { id: 'Program', en: 'Programs' },
      links: [
        { label: { id: 'Kelas Reguler', en: 'Regular Classes' }, href: '/pricing' },
        {
          label: { id: 'Persiapan TKA SMP', en: 'SMP TKA Preparation' },
          href: '/pricing?jenjang=smp'
        },
        { label: { id: 'Kelas Privat', en: 'Private Classes' }, href: '/pricing' },
        { label: { id: 'Quiz Trial Gratis', en: 'Free Trial Quiz' }, href: '#' }
      ]
    },
    {
      title: { id: 'Rumbasha', en: 'Rumbasha' },
      links: [
        { label: { id: 'Tentang Kami', en: 'About Us' }, href: '#' },
        { label: { id: 'Fasilitas', en: 'Facilities' }, href: '/#fasilitas' },
        { label: { id: 'Cabang & Lokasi', en: 'Branches & Locations' }, href: '#' },
        { label: { id: 'Kisah Alumni', en: 'Alumni Stories' }, href: '/alumni' }
      ]
    },
    {
      title: { id: 'Bantuan', en: 'Help' },
      links: [
        { label: { id: 'FAQ', en: 'FAQ' }, href: '/#faq' },
        { label: { id: 'Hubungi Kami', en: 'Contact Us' }, href: '#' },
        // Di situs asli "#"; diarahkan ke halaman tambahan yang dipertahankan.
        {
          label: { id: 'Syarat & Ketentuan', en: 'Terms & Conditions' },
          href: '/syarat-ketentuan'
        },
        { label: { id: 'Kebijakan Privasi', en: 'Privacy Policy' }, href: '/kebijakan-privasi' }
      ]
    }
  ],
  contactTitle: { id: 'Kontak', en: 'Contact' },
  phone: { text: '0812 3456 7890', href: 'tel:081234567890' },
  email: { text: 'halo@rumbasha.id', href: 'mailto:halo@rumbasha.id' },
  area: { id: 'Kab. Bekasi & Kab. Bogor', en: 'Bekasi & Bogor Regencies' },
  copyright: {
    id: '© 2026 Rumbasha Learning Center. Hak cipta dilindungi.',
    en: '© 2026 Rumbasha Learning Center. All rights reserved.'
  },
  bottomNote: { id: 'Bimbel SD dan SMP', en: 'Primary & Junior High Tutoring' }
}

export const CTA = {
  eyebrow: { id: 'Pendaftaran TA 2026/2027 dibuka', en: '2026/2027 enrolment is open' },
  title: {
    id: 'Siap melangkah ke SMA favorit pilihanmu?',
    en: 'Ready to step into your favourite senior high school?'
  },
  desc: {
    id: 'Mulai dengan kelas trial gratis. Rasakan dulu cara belajarnya, baru putuskan.',
    en: 'Start with a free trial class. Experience how we teach first, then decide.'
  },
  primary: { id: 'Daftar Sekarang', en: 'Register Now' },
  secondary: { id: 'Hubungi Kami', en: 'Contact Us' },
  quotaTitle: { id: 'Kuota terbatas', en: 'Limited seats' },
  quotaDesc: { id: 'Maksimal 10 murid per kelas', en: 'Max. 10 students per class' },
  imageAlt: {
    id: 'Siswi berhijab putih tersenyum menunjuk ke atas',
    en: 'Smiling student in a white hijab pointing up'
  }
}
