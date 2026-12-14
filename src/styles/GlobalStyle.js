import { createGlobalStyle } from 'styled-components'

// Preflight Tailwind v4 + gaya global situs asli (rumbasha.vercel.app)
const GlobalStyle = createGlobalStyle`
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
    color: ${({ theme }) => theme.colors.navy};
    font-family: ${({ theme }) => theme.fonts.sans};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: #fff;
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

  .math { font-family: ${({ theme }) => theme.fonts.math}; white-space: nowrap; font-size: 1.12em; }
  .math i { padding-right: 0.04em; font-style: italic; }
  .math .frac {
    vertical-align: middle;
    flex-direction: column;
    align-items: center;
    margin: 0 0.12em;
    font-size: 0.82em;
    line-height: 1.05;
    display: inline-flex;
  }
  .math .frac > span:first-child { border-bottom: 1px solid; padding: 0 0.15em; }
  .math .sqrt { border-top: 1px solid; margin-left: 0.05em; padding: 0 0.1em; }
  .math sup, .math sub { font-size: 0.7em; }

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
