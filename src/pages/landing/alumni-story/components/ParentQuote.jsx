import useLocalized from '@/hooks/useLocalized'

import { ParentBox, ParentHalo, ParentRow, ParentWho } from '../styles'

export default function ParentQuote({ story }) {
  const { l } = useLocalized()

  return (
    <ParentBox>
      <ParentHalo aria-hidden />
      <ParentRow>
        <span aria-hidden>“</span>
        <div>
          <p>{l(story.parent.quote)}</p>
          <ParentWho>
            <span>{story.parent.initials}</span>
            <div>
              <p>{story.parent.name}</p>
              <p>{l(story.parent.role)}</p>
            </div>
          </ParentWho>
        </div>
      </ParentRow>
    </ParentBox>
  )
}
