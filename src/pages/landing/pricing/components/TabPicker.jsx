import { useRef } from 'react'

import { PRICING_TABS, PRICING_UI } from '@/content/pricing'
import useActivePill from '@/hooks/useActivePill'
import useLocalized from '@/hooks/useLocalized'

import { Picker, Pill, Tab, TabList } from '../styles'

export default function TabPicker({ activeId, onSelect }) {
  const { l } = useLocalized()
  const listRef = useRef(null)
  const pill = useActivePill(listRef, activeId)

  return (
    <Picker>
      <p>{l(PRICING_UI.chooseLabel)}</p>
      <TabList ref={listRef} role="tablist">
        {pill && (
          <Pill style={{ translate: `${pill.x}px ${pill.y}px`, width: pill.w, height: pill.h }} />
        )}
        {PRICING_TABS.map((p) => (
          <Tab
            key={p.id}
            data-tab={p.id}
            role="tab"
            type="button"
            aria-selected={p.id === activeId}
            $active={p.id === activeId}
            onClick={() => onSelect(p.id)}
          >
            <span>{l(p.tab)}</span>
          </Tab>
        ))}
      </TabList>
    </Picker>
  )
}
