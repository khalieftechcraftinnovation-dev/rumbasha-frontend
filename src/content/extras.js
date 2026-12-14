// Konten halaman tambahan (tidak ada di situs asli, dipertahankan atas permintaan). { id, en }
const t = (id, en) => ({ id, en })

export const PROGRAM_LEVELS = {
  prasd: { name: t('Pra SD', 'Pre-Primary'), pricing: 'sd' },
  sd: { name: t('SD', 'Primary (SD)'), pricing: 'sd' },
  smp: { name: t('SMP', 'Junior High (SMP)'), pricing: 'smp' },
  sma: { name: t('SMA', 'Senior High (SMA)'), pricing: 'sma' }
}

export const PROGRAM_UI = {
  crumb: t('Program', 'Programs'),
  eyebrow: t('Segera hadir', 'Coming soon'),
  title: t('Halaman Program {level} segera hadir', 'The {level} Program page is coming soon'),
  desc: t(
    'Sementara itu, lihat isi paket {level} di halaman Paket Belajar atau konsultasikan langsung dengan admin.',
    'Meanwhile, see the {level} packages on the Learning Packages page or talk to our admin directly.'
  ),
  seePackages: t('Lihat Paket Belajar', 'See Learning Packages'),
  backHome: t('Kembali ke Beranda', 'Back to Home')
}

export const STATIC_PAGES = {
  terms: {
    title: t('Syarat & Ketentuan', 'Terms & Conditions'),
    eyebrow: t('Informasi', 'Information'),
    updated: t('Terakhir diperbarui: November 2026', 'Last updated: November 2026'),
    body: t(
      'Konten syarat & ketentuan Rumbasha akan ditambahkan di sini. Hubungi admin lewat WhatsApp untuk informasi lebih lanjut.',
      'Rumbasha terms & conditions will be added here. Contact our admin on WhatsApp for more information.'
    )
  },
  privacy: {
    title: t('Kebijakan Privasi', 'Privacy Policy'),
    eyebrow: t('Informasi', 'Information'),
    updated: t('Terakhir diperbarui: November 2026', 'Last updated: November 2026'),
    body: t(
      'Konten kebijakan privasi Rumbasha akan ditambahkan di sini. Hubungi admin lewat WhatsApp untuk informasi lebih lanjut.',
      'Rumbasha privacy policy will be added here. Contact our admin on WhatsApp for more information.'
    )
  }
}
