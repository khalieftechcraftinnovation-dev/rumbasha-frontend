import { useParams } from 'react-router-dom'

import * as db from '@/shared/store'

export default function useRecord(collection) {
  const { id } = useParams()
  const rows = db.useDb(collection)
  const record = id ? rows.find((r) => String(r.id) === id) : null
  return { record, missing: Boolean(id) && !record }
}
