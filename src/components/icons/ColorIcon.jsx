import { useId } from 'react'

// Set ikon berwarna dari situs asli (viewBox 48x48). `g(name)` -> id gradien unik.
const ICONS = {
  home: (g) => ({
    tint: '#FFF0E3',
    defs: [
      ['roof', '#FFA75E', '#E9620F'],
      ['wall', '#FFFDF8', '#FFE3C7'],
      ['door', '#6E71E0', '#3F4197']
    ],
    body: (
      <>
        <rect x="30.5" y="11" width="4.5" height="9" rx="1.2" fill="#D9570B" />
        <rect x="12" y="22" width="24" height="17" rx="3" fill={`url(#${g('wall')})`} />
        <path
          d="M7.4 23.6 24 9.6l16.6 14a2.1 2.1 0 0 1-2.7 3.2L24 15.1 10.1 26.8a2.1 2.1 0 0 1-2.7-3.2z"
          fill={`url(#${g('roof')})`}
        />
        <rect x="20.5" y="28" width="7" height="11" rx="2.2" fill={`url(#${g('door')})`} />
        <circle cx="26" cy="33.8" r=".9" fill="#FFC94D" />
        <rect x="29.5" y="25.5" width="4.5" height="4.5" rx="1.2" fill="#8EC5FF" />
        <rect x="14" y="25.5" width="4.5" height="4.5" rx="1.2" fill="#8EC5FF" />
      </>
    )
  }),
  modul: (g) => ({
    tint: '#EEF0FF',
    defs: [
      ['back', '#5FD6A2', '#14A06B'],
      ['front', '#7376E6', '#3F4197']
    ],
    body: (
      <>
        <rect
          x="16"
          y="8"
          width="22"
          height="28"
          rx="3.5"
          fill={`url(#${g('back')})`}
          transform="rotate(8 27 22)"
        />
        <rect x="10" y="11" width="24" height="29" rx="3.5" fill={`url(#${g('front')})`} />
        <path
          d="M12.5 34.5h19.5v3.2a1.3 1.3 0 0 1-1.3 1.3H13.8a1.3 1.3 0 0 1-1.3-1.3z"
          fill="#fff"
        />
        <rect x="12.5" y="11" width="2.4" height="23.5" fill="#2E3080" opacity=".35" />
        <rect x="17.5" y="16" width="12" height="5" rx="1.5" fill="#fff" opacity=".92" />
        <path d="M26.5 11v9l2.3-1.8L31 20v-9z" fill="#FF9A4D" />
      </>
    )
  }),
  daily: (g) => ({
    tint: '#FFF6DB',
    defs: [['body', '#FFD86B', '#F59E0B']],
    body: (
      <>
        <rect x="21.2" y="7.5" width="5.6" height="4.5" rx="1.3" fill="#D97706" />
        <rect
          x="33"
          y="12"
          width="4"
          height="3.4"
          rx="1"
          fill="#D97706"
          transform="rotate(42 35 13.7)"
        />
        <circle cx="24" cy="27" r="13.5" fill={`url(#${g('body')})`} />
        <circle cx="24" cy="27" r="10" fill="#fff" />
        <path d="M26 18.5 18.8 28.4h4.7l-1.6 7.6 7.4-10.3h-4.8z" fill="#F78433" />
      </>
    )
  }),
  ujikom: (g) => ({
    tint: '#E8F2FF',
    defs: [['board', '#62B0F5', '#2A73C9']],
    body: (
      <>
        <rect x="10.5" y="9" width="27" height="31.5" rx="4" fill={`url(#${g('board')})`} />
        <rect x="14" y="13" width="20" height="24.5" rx="2" fill="#fff" />
        <rect x="18" y="6.5" width="12" height="6.5" rx="2.2" fill="#3F4197" />
        <rect x="21.5" y="8.4" width="5" height="2" rx="1" fill="#9FA2F0" />
        {[18.5, 24.5, 30.5].map((y, i) => (
          <g key={y}>
            <rect
              x="16.5"
              y={y - 1.8}
              width="4.4"
              height="4.4"
              rx="1.2"
              fill={i < 2 ? '#16A34A' : '#E3E8F2'}
            />
            {i < 2 && (
              <path
                d={`M17.6 ${y + 0.4}l1.1 1.1 2-2.2`}
                stroke="#fff"
                strokeWidth="1.3"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            <rect x="23" y={y - 0.6} width={i === 1 ? 6 : 8.5} height="2" rx="1" fill="#C9D3E6" />
          </g>
        ))}
      </>
    )
  }),
  rumath: (g) => ({
    tint: '#E9F6EF',
    defs: [['body', '#3DCB92', '#0E8455']],
    body: (
      <>
        <rect x="12" y="7.5" width="24" height="33" rx="5" fill={`url(#${g('body')})`} />
        <rect x="15.5" y="11" width="17" height="7.5" rx="2" fill="#E9FFF5" />
        <rect x="24" y="13.5" width="6" height="2.5" rx="1.2" fill="#0E8455" />
        {[0, 1, 2].flatMap((r) =>
          [0, 1, 2].map((c) => (
            <rect
              key={`${r}${c}`}
              x={15.5 + 6 * c}
              y={21.5 + 6 * r}
              width="5"
              height="4.6"
              rx="1.4"
              fill={r === 2 && c === 2 ? '#FF9A4D' : c === 2 ? '#FFE08A' : '#fff'}
            />
          ))
        )}
      </>
    )
  }),
  trophy: (g) => ({
    tint: '#FFF6DB',
    defs: [['cup', '#FFE58A', '#E9A400']],
    body: (
      <>
        <path
          d="M14 12H9.8a1.3 1.3 0 0 0-1.3 1.4c.4 4.6 3 7.7 7.2 8.4M34 12h4.2a1.3 1.3 0 0 1 1.3 1.4c-.4 4.6-3 7.7-7.2 8.4"
          fill="none"
          stroke="#C98A06"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path d="M13.5 8.5h21v9a10.5 10.5 0 0 1-21 0z" fill={`url(#${g('cup')})`} />
        <path
          d="M17.5 11.5v6"
          stroke="#fff"
          strokeOpacity=".75"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="m24 11.5 1.4 2.8 3 .4-2.2 2.1.5 3-2.7-1.4-2.7 1.4.5-3-2.2-2.1 3-.4z"
          fill="#fff"
          fillOpacity=".92"
        />
        <path d="M21.5 27.5h5l.8 6h-6.6z" fill="#E9A400" />
        <rect x="15.5" y="33" width="17" height="6.5" rx="2" fill="#7A4B12" />
        <rect x="19.5" y="35.2" width="9" height="2" rx="1" fill="#FFD66B" />
      </>
    )
  }),
  paket: (g) => ({
    tint: '#F1EEFF',
    defs: [
      ['box', '#9486FA', '#5B4BD6'],
      ['lid', '#B0A6FF', '#7466EA']
    ],
    body: (
      <>
        <path
          d="M24 16c-2-4.5-8-6-8.6-2.6-.5 2.6 4.4 3.6 8.6 2.6zm0 0c2-4.5 8-6 8.6-2.6.5 2.6-4.4 3.6-8.6 2.6z"
          fill="#FFB020"
        />
        <rect x="11" y="22" width="26" height="17.5" rx="3" fill={`url(#${g('box')})`} />
        <rect x="9" y="15.5" width="30" height="8" rx="2.6" fill={`url(#${g('lid')})`} />
        <rect x="21.5" y="15.5" width="5" height="24" fill="#FFC94D" />
      </>
    )
  }),
  coin: (g) => ({
    tint: '#FFF6DB',
    defs: [['front', '#FFE27F', '#F0A500']],
    body: (
      <>
        <circle cx="28.5" cy="24" r="12" fill="#D48C00" />
        <circle cx="22" cy="25" r="12.5" fill={`url(#${g('front')})`} />
        <circle cx="22" cy="25" r="9" fill="none" stroke="#D48C00" strokeWidth="1.6" />
        <path d="m22 19 1.8 3.7 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6z" fill="#fff" />
      </>
    )
  }),
  bell: (g) => ({
    tint: '#FFF0E3',
    defs: [['bell', '#FFD066', '#F59E0B']],
    body: (
      <>
        <circle cx="24" cy="36.5" r="3.6" fill="#F78433" />
        <path
          d="M24 8.5a2 2 0 0 1 2 2v1.3a10.2 10.2 0 0 1 8.2 10v6.4l2.6 3.4a1.3 1.3 0 0 1-1 2.1H12.2a1.3 1.3 0 0 1-1-2.1l2.6-3.4v-6.4a10.2 10.2 0 0 1 8.2-10v-1.3a2 2 0 0 1 2-2z"
          fill={`url(#${g('bell')})`}
        />
        <path
          d="M18 21a6.5 6.5 0 0 1 3.5-4.6"
          stroke="#fff"
          strokeOpacity=".8"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </>
    )
  }),
  profil: (g) => ({
    tint: '#EEF0FF',
    defs: [['shirt', '#7376E6', '#3F4197']],
    body: (
      <>
        <path d="M10.5 40.5a13.5 11.5 0 0 1 27 0z" fill={`url(#${g('shirt')})`} />
        <circle cx="24" cy="19.5" r="8" fill="#FFD2AE" />
        <path
          d="M16 18.5a8 8 0 0 1 16 0c-3 0-6.5-1.3-8.2-3.6C22 17.2 19 18.5 16 18.5z"
          fill="#3A2A55"
        />
        <circle cx="21" cy="21" r="1" fill="#3A2A55" />
        <circle cx="27" cy="21" r="1" fill="#3A2A55" />
        <path
          d="m21.5 32 2.5 3 2.5-3"
          stroke="#fff"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    )
  }),
  star: (g) => ({
    tint: '#FFF6DB',
    defs: [['star', '#FFE27F', '#F59E0B']],
    body: (
      <>
        <path
          d="m24 7.5 4.9 9.9 10.9 1.6-7.9 7.7 1.9 10.9L24 32.5l-9.8 5.1 1.9-10.9-7.9-7.7 10.9-1.6z"
          fill={`url(#${g('star')})`}
          stroke="#E08A00"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="m20.5 18 2-4"
          stroke="#fff"
          strokeOpacity=".85"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </>
    )
  }),
  chart: (g) => ({
    tint: '#EEF0FF',
    defs: [
      ['a', '#FFB077', '#F07A22'],
      ['b', '#7376E6', '#3F4197'],
      ['c', '#4FD69C', '#14A06B']
    ],
    body: (
      <>
        <rect x="10.5" y="25" width="7.5" height="14" rx="2.2" fill={`url(#${g('a')})`} />
        <rect x="20.3" y="18" width="7.5" height="21" rx="2.2" fill={`url(#${g('b')})`} />
        <rect x="30" y="11" width="7.5" height="28" rx="2.2" fill={`url(#${g('c')})`} />
        <rect x="8.5" y="39" width="31" height="2.4" rx="1.2" fill="#C9CBEB" />
      </>
    )
  }),
  check: (g) => ({
    tint: '#E9F6EF',
    defs: [['badge', '#4ADE80', '#15803D']],
    body: (
      <>
        <circle cx="24" cy="24" r="14.5" fill={`url(#${g('badge')})`} />
        <path
          d="m17.5 24.5 4.5 4.5 8.5-9"
          stroke="#fff"
          strokeWidth="3.6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    )
  }),
  target: (g) => ({
    tint: '#FDECEC',
    defs: [['ring', '#FF7A70', '#D9342B']],
    body: (
      <>
        <circle cx="23" cy="25" r="14" fill={`url(#${g('ring')})`} />
        <circle cx="23" cy="25" r="9.5" fill="#fff" />
        <circle cx="23" cy="25" r="5.5" fill="#E5574D" />
        <path d="m23 25 13-13" stroke="#3F4197" strokeWidth="2.4" strokeLinecap="round" />
        <path d="m33 9.5 1 3.5 3.5 1-3 3-3.5-1-1-3.5z" fill="#FF9A4D" />
      </>
    )
  }),
  matematika: () => ({
    tint: '#EEF0FF',
    defs: [],
    body: (
      <>
        {[
          [9.5, 9.5, '#F78433', 'M15.5 18.5h6M18.5 15.5v6'],
          [26, 9.5, '#5558C9', 'M32 18.5h6'],
          [9.5, 26, '#14A06B', 'm16 32.5 5 5m0-5-5 5'],
          [26, 26, '#2A86DB', 'M32 35h6M35 32.2v.1M35 37.8v.1']
        ].map(([x, y, fill, d]) => (
          <g key={fill}>
            <rect x={x} y={y} width="12.5" height="12.5" rx="3.5" fill={fill} />
            <path d={d} stroke="#fff" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          </g>
        ))}
      </>
    )
  }),
  ipa: (g) => ({
    tint: '#E9F6EF',
    defs: [['liquid', '#5BE3A8', '#0E9A62']],
    body: (
      <>
        <path
          d="M19.5 8h9v11l9.3 15.5a3.6 3.6 0 0 1-3.1 5.5H13.3a3.6 3.6 0 0 1-3.1-5.5L19.5 19z"
          fill="#fff"
          stroke="#9FB6C9"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M14.2 27.5h19.6l4 6.9a3.6 3.6 0 0 1-3.1 5.5H13.3a3.6 3.6 0 0 1-3.1-5.5z"
          fill={`url(#${g('liquid')})`}
        />
        <rect x="17.5" y="6.5" width="13" height="3.5" rx="1.6" fill="#3F4197" />
        <circle cx="20" cy="33" r="1.8" fill="#fff" opacity=".8" />
        <circle cx="26.5" cy="35.5" r="1.2" fill="#fff" opacity=".8" />
        <circle cx="29" cy="22" r="1.4" fill="#5BE3A8" />
        <circle cx="31.5" cy="17" r="1" fill="#5BE3A8" />
      </>
    )
  }),
  'b-indonesia': (g) => ({
    tint: '#FDECEC',
    defs: [['cover', '#FF7F75', '#D63A30']],
    body: (
      <>
        <path
          d="M6.5 14.5a2 2 0 0 1 2-2c5.2 0 10.6.8 15.5 4 4.9-3.2 10.3-4 15.5-4a2 2 0 0 1 2 2v21a1.5 1.5 0 0 1-1.6 1.5c-5.4-.3-10.8.6-15.9 3.5-5.1-2.9-10.5-3.8-15.9-3.5a1.5 1.5 0 0 1-1.6-1.5z"
          fill={`url(#${g('cover')})`}
        />
        <path
          d="M9.5 13.8c4.9 0 9.6.8 14.5 3.7v20c-4.4-2.4-9.4-3.4-14.5-3.2zM38.5 13.8c-4.9 0-9.6.8-14.5 3.7v20c4.4-2.4 9.4-3.4 14.5-3.2z"
          fill="#fff"
        />
        <path
          d="M13 20h7m-7 4h7m-7 4h5M28 20h7m-7 4h7m-7 4h5"
          stroke="#F4B4AE"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </>
    )
  }),
  'b-inggris': (g) => ({
    tint: '#E8F2FF',
    defs: [['bubble', '#62B0F5', '#2A73C9']],
    body: (
      <>
        <path
          d="M30 26h7.5a2.5 2.5 0 0 1 2.5 2.5v6a2.5 2.5 0 0 1-2.5 2.5H37l.4 3.5-4.4-3.5h-3a2.5 2.5 0 0 1-2.5-2.5z"
          fill="#FF9A4D"
        />
        <path
          d="M11 8.5h22a3.5 3.5 0 0 1 3.5 3.5v13a3.5 3.5 0 0 1-3.5 3.5H19l-6.5 5 .7-5H11A3.5 3.5 0 0 1 7.5 25V12A3.5 3.5 0 0 1 11 8.5z"
          fill={`url(#${g('bubble')})`}
        />
        <text
          x="22"
          y="22.5"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="800"
          fill="#fff"
          fontFamily="inherit"
        >
          Hi!
        </text>
        <text
          x="33.7"
          y="34.6"
          textAnchor="middle"
          fontSize="6.5"
          fontWeight="800"
          fill="#fff"
          fontFamily="inherit"
        >
          Aa
        </text>
      </>
    )
  }),
  ips: (g) => ({
    tint: '#E3F5F5',
    defs: [['sea', '#5CC2F2', '#1E7FC8']],
    body: (
      <>
        <path
          d="M11 22a13 13 0 0 0 23.6 7.5"
          stroke="#8A93A5"
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
        />
        <rect x="22.5" y="36" width="3" height="3.5" fill="#8A93A5" />
        <rect x="16" y="39" width="16" height="3" rx="1.5" fill="#5B6375" />
        <circle cx="24" cy="21" r="11.5" fill={`url(#${g('sea')})`} />
        <path
          d="M17 15.5c2.5-.8 4.6.4 4.2 2.6-.3 1.6-2.5 1.5-2.8 3.5-.3 1.7-2.4 2-3.5.8a11.4 11.4 0 0 1 2.1-6.9zM26.5 11.8c2.6.6 6.2 3 6.6 6.2-1.4.7-3 .1-3.9 1.4-.9 1.5.5 3.4-1 4.7-1.7 1.4-4.2.2-4.1-2 .1-1.9 1.9-2.4 1.5-4.2-.3-1.6-2.3-2.6.9-6.1zM20 27.5c1.6-.6 3.6.3 3.7 2-1.3.6-2.7.7-4.2.5.1-.9 0-1.9.5-2.5z"
          fill="#57D68D"
        />
      </>
    )
  }),
  graduation: (g) => ({
    tint: '#EEF0FF',
    defs: [
      ['cap', '#7376E6', '#3F4197'],
      ['band', '#5558C9', '#2E3080']
    ],
    body: (
      <>
        <path d="M14 23.5v8c0 3.3 4.5 6 10 6s10-2.7 10-6v-8L24 28z" fill={`url(#${g('band')})`} />
        <path d="M5.5 19.5 24 11l18.5 8.5L24 28z" fill={`url(#${g('cap')})`} />
        <path d="M5.5 19.5 24 28l18.5-8.5L24 23z" fill="#2E3080" opacity=".35" />
        <path d="M37.5 21.8v9.4" stroke="#FFB020" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M35.3 31.2h4.4l.9 4.6a1 1 0 0 1-1 1.2h-4.2a1 1 0 0 1-1-1.2z" fill="#FFB020" />
        <path
          d="m20 17 6-2.6"
          stroke="#fff"
          strokeOpacity=".7"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </>
    )
  }),
  alumni: (g) => ({
    tint: '#FFF0E3',
    defs: [
      ['left', '#FFA75E', '#E9620F'],
      ['right', '#7376E6', '#3F4197']
    ],
    body: (
      <>
        <path
          d="M6.5 38.5c0-6.6 4.5-10.5 10.5-10.5s10.5 3.9 10.5 10.5z"
          fill={`url(#${g('left')})`}
        />
        <circle cx="17" cy="20" r="6.2" fill="#FFD2AE" />
        <path
          d="M10.8 19.4a6.2 6.2 0 0 1 12.4 0c-2.4 0-5-1-6.3-2.8-1.3 1.8-3.7 2.8-6.1 2.8z"
          fill="#3A2A55"
        />
        <path
          d="M20.5 40c0-6.6 4.5-10.5 10.5-10.5S41.5 33.4 41.5 40z"
          fill={`url(#${g('right')})`}
        />
        <circle cx="31" cy="21.5" r="6.2" fill="#E9B48C" />
        <path
          d="M24.8 21.4c0-4 2.6-6.2 6.2-6.2s6.2 2.3 6.2 6.2c-2.8 0-5.3-1.3-6.6-3.3-.8 2-3 3.3-5.8 3.3z"
          fill="#1F1A30"
        />
      </>
    )
  }),
  location: (g) => ({
    tint: '#FDECEC',
    defs: [['pin', '#FF7A70', '#D9342B']],
    body: (
      <>
        <ellipse cx="24" cy="39.5" rx="9" ry="2.6" fill="#F4B4AE" />
        <path
          d="M24 7.5c-7 0-12.5 5.3-12.5 12.2C11.5 29 24 39 24 39s12.5-10 12.5-19.3C36.5 12.8 31 7.5 24 7.5z"
          fill={`url(#${g('pin')})`}
        />
        <circle cx="24" cy="19.5" r="5.2" fill="#fff" />
        <path
          d="M15.5 16.5a9 9 0 0 1 5-5.5"
          stroke="#fff"
          strokeOpacity=".6"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </>
    )
  }),
  pencil: (g) => ({
    tint: '#FFF6DB',
    defs: [['body', '#FFD86B', '#F59E0B']],
    body: (
      <>
        <path d="m29.5 8.8 9.7 9.7-17.4 17.4-9.7-9.7z" fill={`url(#${g('body')})`} />
        <path d="m34.4 13.6 4.8 4.9-17.4 17.4-4.8-4.9z" fill="#F07A22" opacity=".55" />
        <path d="m12.1 26.2 9.7 9.7-12.6 3.4a.9.9 0 0 1-1.1-1.1z" fill="#FFE3C7" />
        <path d="m9.1 35.1 3.8 3.8-4.4 1.2a.4.4 0 0 1-.5-.5z" fill="#3A2A55" />
        <path
          d="m29.5 8.8 2.6-2.6a2.8 2.8 0 0 1 4 0l5.7 5.7a2.8 2.8 0 0 1 0 4l-2.6 2.6z"
          fill="#F38BA0"
        />
        <path d="m27.7 10.6 9.7 9.7" stroke="#C9CBEB" strokeWidth="2" />
      </>
    )
  }),
  flame: (g) => ({
    tint: '#FFF0E3',
    defs: [
      ['outer', '#FFA75E', '#E9620F'],
      ['inner', '#FFE27F', '#FFB020']
    ],
    body: (
      <>
        <path
          d="M24 6c1.2 7.5-7.5 11.2-7.5 21.2 0 6.3 3.8 12.3 8.8 12.3 5.6 0 10-5 10-11.9 0-5.6-3.1-8.7-5-13.7-1.2 3.7-2.5 5-4.4 5.6C27.8 13.9 25.9 9.1 24 6z"
          fill={`url(#${g('outer')})`}
        />
        <path
          d="M24.6 22.7c-.6 4.4-5 6.3-5 11.3 0 3.1 2.5 6.2 5.6 6.2s5.6-2.5 5.6-6.2c0-3.1-1.9-5-3.1-7.5-.6 1.9-1.2 2.5-2.5 3.1.6-2.5 0-5-.6-6.9z"
          fill={`url(#${g('inner')})`}
        />
      </>
    )
  })
}

const MAPEL = {
  Matematika: 'matematika',
  IPA: 'ipa',
  'B. Indonesia': 'b-indonesia',
  'B. Inggris': 'b-inggris',
  IPS: 'ips'
}

/**
 * Ikon berwarna. `tile` = latar kotak berwarna (rx 14). `size` -> lebar/tinggi CSS.
 */
export default function ColorIcon({ name, mapel, tile = true, size = 40, className, style }) {
  const key = name ?? (mapel ? (MAPEL[mapel] ?? 'modul') : 'modul')
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const g = (n) => `ci${uid}${n}`
  const { tint, defs, body } = (ICONS[key] ?? ICONS.modul)(g)
  const dim = typeof size === 'number' ? `${size}px` : size

  return (
    <svg
      viewBox={tile ? '0 0 48 48' : '5 5 38 38'}
      className={className}
      style={{ flexShrink: 0, width: dim, height: dim, ...style }}
      aria-hidden
    >
      {defs.length > 0 && (
        <defs>
          {defs.map(([id, a, b]) => (
            <linearGradient key={id} id={g(id)} x1="0" y1="0" x2="0.35" y2="1">
              <stop offset="0" stopColor={a} />
              <stop offset="1" stopColor={b} />
            </linearGradient>
          ))}
        </defs>
      )}
      {tile && <rect width="48" height="48" rx="14" fill={tint} />}
      <g transform={tile ? 'translate(4.8 4.8) scale(.8)' : undefined}>{body}</g>
    </svg>
  )
}
