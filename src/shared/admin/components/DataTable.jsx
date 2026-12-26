// Tabel admin berbasis antd Table, tampilannya disamakan dengan Table lama di shared/admin/common.
// columns memakai format antd: { title, dataIndex?, render(value, row, index), className, align }.
// select: { ids:Set, onChange(Set) } untuk kolom centang (mengikuti `select` pada Table lama).
// Kelas kolom: col-muted, col-strong, col-small, col-nowrap, col-name, col-question, col-note, col-clamp.
import { ConfigProvider, Table } from 'antd'
import styled from 'styled-components'

import { useThemeMode } from '@/context/ThemeModeContext'
import { theme } from '@/styles/theme'

const c = theme.colors

const tableTheme = (c) => ({
  components: {
    Table: {
      headerBg: c.sidebar,
      headerColor: c.ink2,
      headerSplitColor: 'transparent',
      headerBorderRadius: 0,
      borderColor: c.border2,
      rowHoverBg: c.sidebar,
      cellPaddingBlock: 12,
      cellPaddingInline: 16,
      fontSize: 14,
      fontWeightStrong: 600,
      colorText: c.ink
    }
  }
})

const Box = styled.div`
  border-radius: 20px;
  border: 1px solid ${c.border2};
  background-color: ${({ theme }) => theme.colors.card};
  overflow: hidden;

  .ant-table {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
  }
  .ant-table-container {
    border-radius: 0;
  }
  .ant-table-thead > tr > th.ant-table-cell {
    white-space: nowrap;
    border-radius: 0;
    border-bottom: 1px solid ${c.border2};
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    &::before {
      display: none;
    }
  }
  .ant-table-tbody > tr > td.ant-table-cell {
    border-bottom: 1px solid ${c.border2};
    vertical-align: middle;
    color: ${c.ink};
  }
  .ant-table-tbody > tr:last-child > td.ant-table-cell {
    border-bottom: 0;
  }
  && .ant-table-cell:first-child {
    padding-left: 20px;
  }
  && .ant-table-cell:last-child {
    padding-right: 20px;
  }

  .col-muted {
    color: ${c.ink2};
  }
  .col-strong {
    font-weight: 600;
  }
  .col-small {
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
  }
  .col-nowrap {
    white-space: nowrap;
  }
  .col-success {
    color: ${c.successInk};
  }
  .col-danger {
    color: ${c.destructiveInk};
  }
  .col-name {
    max-width: 240px;
  }
  .col-question {
    max-width: 340px;
  }
  .col-note {
    max-width: 260px;
  }
  .col-clamp {
    max-width: 260px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .table-empty {
    padding-block: 28px;
    text-align: center;
    color: ${c.subtle};
  }
`

/**
 * loading: spinner antd; isi tabel ikut dikosongkan (tanpa pesan kosong).
 * minWidth: lebar minimum sebelum tabel bisa digeser ke samping.
 */
export default function DataTable({
  columns,
  rows,
  loading = false,
  empty = 'Belum ada data yang cocok.',
  minWidth = 760,
  rowKey = (row, index) => row.id ?? index,
  select,
  ...rest
}) {
  const { palette } = useThemeMode()
  return (
    <ConfigProvider theme={tableTheme(palette)}>
      <Box>
        <Table
          columns={columns}
          dataSource={loading ? [] : rows}
          rowKey={rowKey}
          loading={loading}
          pagination={false}
          scroll={{ x: minWidth }}
          rowSelection={
            select && {
              columnWidth: 40,
              // Pilihan di halaman lain tetap tersimpan
              preserveSelectedRowKeys: true,
              selectedRowKeys: [...select.ids],
              onChange: (keys) => select.onChange(new Set(keys)),
              getCheckboxProps: (row) => ({ 'aria-label': `Pilih ${row.name ?? row.id}` })
            }
          }
          locale={{ emptyText: <div className="table-empty">{loading ? null : empty}</div> }}
          {...rest}
        />
      </Box>
    </ConfigProvider>
  )
}
