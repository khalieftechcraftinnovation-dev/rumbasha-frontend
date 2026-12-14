import { useParams } from 'react-router-dom'

import { useDb } from '@/shared/store'

const useResult = () => {
  const { id } = useParams()
  return useDb('sResults').find((r) => String(r.id) === id)
}

export default useResult
