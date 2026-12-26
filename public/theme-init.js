// Memasang tema sebelum React jalan agar tidak berkedip putih saat halaman dimuat.
// Kunci dan aturan areanya sama dengan src/context/ThemeModeContext.jsx.
;(function () {
  try {
    if (!/^\/(admin|student)(\/|$)/.test(location.pathname)) return
    var mode = localStorage.getItem('rumbasha-theme')
    var dark =
      mode === 'dark' || (mode === 'system' && matchMedia('(prefers-color-scheme: dark)').matches)
    if (dark) document.documentElement.dataset.theme = 'dark'
  } catch {
    // Penyimpanan diblokir: mulai dari mode terang.
  }
})()
