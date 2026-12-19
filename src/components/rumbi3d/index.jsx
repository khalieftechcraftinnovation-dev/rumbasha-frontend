import { lazy, Suspense } from 'react'

// Three.js baru diunduh saat maskot ditampilkan (bundelnya besar, jadi tidak ikut halaman lain)
const Player = lazy(() => import('./Rumbi3D.jsx'))

// Gambar statis selagi scene dimuat, atau bila WebGL tidak tersedia
function StaticRumbi({ mascot, className }) {
  return (
    <div className={className} style={{ display: 'grid', placeItems: 'center' }}>
      {mascot !== 'lumba' && (
        <img
          src="/illustrations/rumbi/yey.webp"
          alt=""
          draggable={false}
          style={{ height: '70%', userSelect: 'none' }}
        />
      )}
    </div>
  )
}

/**
 * Maskot 3D. `mascot`: 'kucing' | 'lumba'. Ukuran mengikuti kotak induk lewat `className`
 * (beri tinggi yang jelas, mis. height: 100%).
 */
export default function Rumbi3D({ mascot = 'kucing', className }) {
  const fallback = <StaticRumbi mascot={mascot} className={className} />
  return (
    <Suspense fallback={fallback}>
      <Player key={mascot} mascot={mascot} className={className} fallback={fallback} />
    </Suspense>
  )
}
