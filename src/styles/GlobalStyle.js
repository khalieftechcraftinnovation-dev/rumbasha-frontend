import { createGlobalStyle } from 'styled-components'

import { darkPalette, lightColors, themedKeys } from './theme'

const variables = (colors) => themedKeys.map((key) => `--c-${key}:${colors[key]};`).join('')

// Preflight Tailwind v4 + gaya global situs asli (rumbasha.vercel.app)
const GlobalStyle = createGlobalStyle`
  :root {
    ${variables(lightColors)}
  }
  :root[data-theme='dark'] {
    color-scheme: dark;
    ${variables(darkPalette)}
  }

  /* Bayangan tidak terlihat di latar hitam: panel melayang dibedakan dengan garis */
  :root[data-theme='dark'] :is(.ant-modal-content, .ant-dropdown-menu, .ant-select-dropdown, .ant-picker-panel-container, .ant-popover-inner) {
    border: 1px solid var(--c-appBorder);
  }

  *, ::after, ::before, ::backdrop, ::file-selector-button {
    box-sizing: border-box;
    border: 0 solid;
    margin: 0;
    padding: 0;
  }

  html, :host {
    -webkit-text-size-adjust: 100%;
    tab-size: 4;
    line-height: 1.5;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif;
    -webkit-tap-highlight-color: transparent;
    scroll-behavior: smooth;
  }

  html, body, #root { min-height: 100%; }

  /* <App> Ant Design memasang font-size 14px & line-height 1.5714 — kembalikan ke base situs (16px / 1.5) */
  .ant-app {
    font-size: 16px;
    line-height: 1.5;
    color: inherit;
    font-family: inherit;
  }

  body {
    color: ${({ theme }) => theme.colors.ink};
    font-family: ${({ theme }) => theme.fonts.sans};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: ${({ theme }) => theme.colors.bg};
    overflow-x: clip;
  }

  hr { height: 0; color: inherit; border-top-width: 1px; }
  h1, h2, h3, h4, h5, h6 { font-size: inherit; font-weight: inherit; }
  a { color: inherit; text-decoration: inherit; }
  b, strong { font-weight: bolder; }
  small { font-size: 80%; }
  table { text-indent: 0; border-color: inherit; border-collapse: collapse; }
  ol, ul, menu { list-style: none; }
  img, svg, video, canvas, audio, iframe, embed, object { vertical-align: middle; display: block; }
  img, video { max-width: 100%; height: auto; }
  button, input, select, optgroup, textarea, ::file-selector-button {
    font: inherit;
    font-feature-settings: inherit;
    font-variation-settings: inherit;
    letter-spacing: inherit;
    color: inherit;
    opacity: 1;
    background-color: transparent;
    border-radius: 0;
  }
  button, input:where([type='button'], [type='reset'], [type='submit']) { appearance: button; }
  button { cursor: pointer; }
  ::placeholder { opacity: 1; color: color-mix(in oklab, currentcolor 50%, transparent); }
  textarea { resize: vertical; }
  [hidden]:where(:not([hidden='until-found'])) { display: none !important; }

  .sr-only {
    clip-path: inset(50%);
    white-space: nowrap;
    border-width: 0;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    position: absolute;
    overflow: hidden;
  }

  .heading-tracking { letter-spacing: 0.03em; }

  .math .katex { font-size: 1.1em; }
  .math-display { display: block; }
  .math-display .katex-display { margin: 0.6em 0; }
  /* Deret titik / kata sangat panjang di teks soal harus tetap turun baris, bukan melebarkan kartu.
     Di dalam tabel ikut aturan selnya supaya kolom sempit tidak memecah kata. */
  /* pre-line: Enter yang diketik admin di teks soal ikut tampil */
  .math-text { overflow-wrap: anywhere; white-space: pre-line; }
  table .math-text { overflow-wrap: inherit; }
  .math-text b { font-weight: 700; }
  .math-text i { font-style: italic; }
  .math-text u { text-decoration: underline; }
  .math-text.is-aligned { display: block; width: 100%; }
  .math-line { display: block; text-align: left; }
  .math-line.is-center, .rich-area p[style*='center'] { text-align: center; }
  .math-line.is-right, .rich-area p[style*='right'] { text-align: right; }
  .math-line.is-justify, .rich-area p[style*='justify'] { text-align: justify; }

  .marquee-pause:hover .marquee-track { animation-play-state: paused; }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    .motion-safe-anim, .marquee-track { animation: none !important; }
  }

  @keyframes pop {
    0% { opacity: 0; transform: translateY(8px) scale(0.98); }
    to { opacity: 1; transform: none; }
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes pulse { 50% { opacity: 0.5; } }
  @keyframes marquee {
    0% { transform: translate(0); }
    to { transform: translate(-50%); }
  }
  @keyframes marquee-reverse {
    0% { transform: translate(-50%); }
    to { transform: translate(0); }
  }
  @keyframes float {
    0%, to { transform: translateY(0); }
    50% { transform: translateY(-12px); }
  }
  @keyframes app-scroll {
    0%, 12% { transform: translateY(0); }
    48%, 62% { transform: translateY(-1180px); }
    to { transform: translateY(0); }
  }
  @keyframes pulse-ring {
    0% { opacity: 0.7; transform: scale(0.9); }
    to { opacity: 0; transform: scale(1.45); }
  }
`

export default GlobalStyle
