import { useEffect } from 'react'
import styled, { createGlobalStyle } from 'styled-components'

// Replika halaman 404 bawaan Next.js yang dipakai situs asli (tanpa layout situs).
const ErrorBody = createGlobalStyle`
  body { color: #000; background: #fff; margin: 0; }
  @media (prefers-color-scheme: dark) {
    body { color: #fff; background: #000; }
  }
`

const Wrap = styled.div`
  font-family:
    system-ui, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif, 'Apple Color Emoji',
    'Segoe UI Emoji';
  height: 100vh;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  /* Dipakai di dalam layout situs (mis. slug tidak dikenal): tutup seluruh layar */
  ${({ $overlay }) =>
    $overlay &&
    `
    position: fixed;
    inset: 0;
    z-index: 1000;
    height: auto;
    background: #fff;
    color: #000;
    @media (prefers-color-scheme: dark) { background: #000; color: #fff; }
  `}
`

const Code = styled.h1`
  display: inline-block;
  margin: 0 20px 0 0;
  padding: 0 23px 0 0;
  font-size: 24px;
  font-weight: 500;
  vertical-align: top;
  line-height: 49px;
  border-right: 1px solid rgba(0, 0, 0, 0.3);

  @media (prefers-color-scheme: dark) {
    border-right: 1px solid rgba(255, 255, 255, 0.3);
  }
`

const Message = styled.h2`
  font-size: 14px;
  font-weight: 400;
  line-height: 49px;
  margin: 0;
`

export default function NotFoundPage({ overlay = false }) {
  useEffect(() => {
    document.title = '404: This page could not be found.'
  }, [])

  return (
    <Wrap $overlay={overlay}>
      <ErrorBody />
      <div>
        <Code>404</Code>
        <div style={{ display: 'inline-block' }}>
          <Message>This page could not be found.</Message>
        </div>
      </div>
    </Wrap>
  )
}
