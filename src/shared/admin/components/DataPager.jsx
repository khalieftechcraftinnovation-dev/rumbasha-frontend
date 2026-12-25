// Footer paginasi untuk DataTable: halaman disimpan di query ?hal= (sama seperti Pager lama).
// Data yang hanya ada di memori (mis. pratinjau import) memakai onPage, tanpa menyentuh URL.
import { Button, Select } from 'antd'
import styled from 'styled-components'

import { Icon, useQuery } from '@/shared/ui'

import { PAGE_SIZES } from '../pageSize'

const Box = styled.div`
  gap: 12px;
  margin-top: 16px;
  display: flex;
  font-size: 13px;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  color: ${({ theme }) => theme.colors.subtle};

  .pager-right {
    gap: 16px;
    display: flex;
    align-items: center;
  }
  .pager-size {
    gap: 6px;
    display: inline-flex;
    align-items: center;
  }
  .pager-page {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .pager-buttons {
    gap: 4px;
    display: flex;
    align-items: center;
  }
  .pager-button.ant-btn {
    width: 32px;
    min-width: 32px;
    height: 32px;
    border-radius: 9999px;
    padding: 0;
    color: ${({ theme }) => theme.colors.ink};
    &:disabled {
      opacity: 0.3;
      background: transparent;
    }
  }
  .pager-button.ant-btn:not(:disabled):hover {
    color: ${({ theme }) => theme.colors.ink};
    background-color: ${({ theme }) => theme.colors.surface};
  }
  .pager-icon {
    width: 16px;
    height: 16px;
  }
`

const ITEMS = [
  ['chevrons-left', 'Halaman pertama', () => 1],
  ['chevron-left', 'Halaman sebelumnya', (page) => page - 1],
  ['chevron-right', 'Halaman berikutnya', (page) => page + 1],
  ['chevrons-right', 'Halaman terakhir', (page, pages) => pages]
]

/**
 * onPage(halaman): bila ada, menggantikan ?hal= (data di memori, tanpa pilihan baris per halaman).
 * note: teks kiri pengganti "n dari total baris dipilih".
 * Dalam mode URL, jumlah baris per halaman bisa diganti lewat ?baris= (baca dengan usePageSize).
 */
export default function DataPager({ page, pages, size, total, selected = 0, onPage, note }) {
  const q = useQuery()
  return (
    <Box>
      <span>{note ?? `${selected} dari ${total} baris dipilih.`}</span>
      <div className="pager-right">
        <span>
          {onPage ? (
            `${size} baris per halaman`
          ) : (
            <span className="pager-size">
              <Select
                size="small"
                value={size}
                aria-label="Baris per halaman"
                options={PAGE_SIZES.map((n) => ({ value: n, label: n }))}
                onChange={(n) => q.set({ baris: String(n) })}
                popupMatchSelectWidth={false}
              />
              baris per halaman
            </span>
          )}{' '}
          ·{' '}
          <span className="pager-page">
            Halaman {page} dari {pages}
          </span>
        </span>
        <div className="pager-buttons">
          {ITEMS.map(([icon, label, targetOf]) => {
            const target = Math.max(1, Math.min(pages, targetOf(page, pages)))
            return (
              <Button
                key={icon}
                type="text"
                shape="circle"
                aria-label={label}
                disabled={target === page}
                className="pager-button"
                icon={<Icon name={icon} className="pager-icon" />}
                onClick={() =>
                  onPage ? onPage(target) : q.set({ hal: String(target) }, { keepPage: true })
                }
              />
            )
          })}
        </div>
      </div>
    </Box>
  )
}
