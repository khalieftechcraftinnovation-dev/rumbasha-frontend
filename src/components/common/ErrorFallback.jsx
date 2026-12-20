import { Button, Result } from 'antd'
import styled from 'styled-components'

const Wrap = styled.div`
  display: grid;
  place-items: center;
  padding: 24px 16px;
  min-height: ${({ $fullPage }) => ($fullPage ? '100vh' : '60vh')};
`

const Details = styled.details`
  max-width: 720px;
  margin: 8px auto 0;
  text-align: left;

  summary {
    cursor: pointer;
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }

  pre {
    margin: 8px 0 0;
    padding: 12px;
    max-height: 260px;
    overflow: auto;
    font-size: 12px;
    line-height: 1.5;
    white-space: pre-wrap;
    word-break: break-word;
    color: ${({ theme }) => theme.colors.destructiveInk};
    background: ${({ theme }) => theme.colors.destructiveSoft};
    border-radius: 8px;
  }
`

// Gagal memuat chunk hasil code-splitting (biasanya setelah deploy baru / koneksi putus).
const isChunkError = (error) =>
  /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module|Loading chunk/i.test(
    error?.message || ''
  )

const toMessage = (error) => {
  if (!error) return ''
  if (typeof error === 'string') return error
  if (error.statusText || error.status) {
    return `${error.status ?? ''} ${error.statusText ?? ''}`.trim()
  }
  return error.message || String(error)
}

/**
 * Tampilan error yang ramah pengguna.
 * - `onRetry`: coba render ulang tanpa reload (opsional, tombol disembunyikan bila kosong).
 * - `fullPage`: dipakai di luar layout (root errorElement).
 * Detail teknis (pesan + stack) hanya muncul saat development.
 */
export default function ErrorFallback({ error, onRetry, fullPage = false }) {
  const chunk = isChunkError(error)
  const message = toMessage(error)
  const stack = error?.stack || error?.data || ''

  return (
    <Wrap $fullPage={fullPage}>
      <div>
        <Result
          status="error"
          title={chunk ? 'Gagal memuat halaman' : 'Terjadi kesalahan'}
          subTitle={
            chunk
              ? 'Versi aplikasi mungkin sudah diperbarui atau koneksi terputus. Muat ulang halaman untuk melanjutkan.'
              : 'Halaman ini tidak dapat ditampilkan. Coba lagi, atau muat ulang halaman. Jika masalah berlanjut, hubungi admin.'
          }
          extra={[
            onRetry && !chunk && (
              <Button key="retry" type="primary" onClick={onRetry}>
                Coba lagi
              </Button>
            ),
            <Button
              key="reload"
              type={chunk || !onRetry ? 'primary' : 'default'}
              onClick={() => window.location.reload()}
            >
              Muat ulang halaman
            </Button>,
            <Button key="home" href="/">
              Ke beranda
            </Button>
          ]}
        />
        {import.meta.env.DEV && message && (
          <Details>
            <summary>Detail error (hanya tampil di development)</summary>
            <pre>
              {message}
              {typeof stack === 'string' && stack ? `\n\n${stack}` : ''}
            </pre>
          </Details>
        )}
      </div>
    </Wrap>
  )
}
