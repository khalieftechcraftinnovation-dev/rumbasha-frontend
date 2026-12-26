import { Spin } from 'antd'
import { useTranslation } from 'react-i18next'
import styled, { css, keyframes } from 'styled-components'

const fadeIn = keyframes`
  to { opacity: 1; }
`

const Wrap = styled.div`
  width: 100%;
  min-height: 60vh;
  gap: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.subtle};
  /* Ditunda sebentar supaya muatan yang cepat tidak berkedip */
  opacity: 0;
  animation: ${fadeIn} 0.2s ease 0.2s forwards;

  /* compact: untuk bagian halaman (daftar, kartu, dialog). Membentang penuh bila di dalam grid */
  ${({ $compact }) =>
    $compact &&
    css`
      min-height: 0;
      grid-column: 1 / -1;
      padding: 32px 16px;
      gap: 8px;
    `}
`

/** Satu-satunya tampilan "sedang memuat": spinner + keterangan singkat, di tengah. */
export default function PageLoader({ label, compact = false }) {
  const { t } = useTranslation()
  return (
    <Wrap role="status" $compact={compact}>
      <Spin size={compact ? 'default' : 'large'} />
      <span>{label ?? t('common.loading')}</span>
    </Wrap>
  )
}
