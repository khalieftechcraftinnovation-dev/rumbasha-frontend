// Satu dialog untuk semua perubahan coin dan akses: top up, beri paket, akses khusus, batalkan paket.
// Beberapa siswa bisa diproses sekaligus; batalkan paket hanya untuk satu siswa yang punya paket aktif.
import { useState } from 'react'
import styled from 'styled-components'

import DataModal from '@/shared/admin/components/DataModal'
import DataSegment from '@/shared/admin/components/DataSegment'

import { studentLabel } from '../constants'
import CancelPanel from './CancelPanel'
import OverridePanel from './OverridePanel'
import PlanPanel from './PlanPanel'
import TopUpPanel from './TopUpPanel'

const Body = styled.div`
  .manage-tabs {
    margin-bottom: 16px;
  }
`

export default function ManageDialog({ open, targets, tab: initial, onClose, onDone }) {
  const [tab, setTab] = useState(initial)
  const single = targets.length === 1
  const cancellable = single && Boolean(targets[0].access?.subscription_id)

  const tabs = [
    { key: 'coin', label: 'Top up coin' },
    { key: 'paket', label: 'Beri paket' },
    { key: 'akses', label: 'Akses khusus' },
    ...(cancellable ? [{ key: 'batal', label: 'Batalkan paket' }] : [])
  ]
  const active = tabs.some((t) => t.key === tab) ? tab : 'coin'
  const panel = { targets, onDone, onClose }

  return (
    <DataModal
      open={open}
      onClose={onClose}
      title="Coin & akses"
      description={studentLabel(targets)}
    >
      {open && (
        <Body>
          <DataSegment className="manage-tabs" value={active} onChange={setTab} items={tabs} />
          {active === 'coin' && <TopUpPanel {...panel} />}
          {active === 'paket' && <PlanPanel {...panel} />}
          {active === 'akses' && <OverridePanel {...panel} />}
          {active === 'batal' && (
            <CancelPanel student={targets[0]} onDone={onDone} onClose={onClose} />
          )}
        </Body>
      )}
    </DataModal>
  )
}
