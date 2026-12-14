import { markDownloaded } from '@/shared/student/actions'
import { printMaterial } from '@/shared/student/print'

export const download = (m) => {
  markDownloaded(m.id)
  printMaterial(m)
}

export const link = (params) =>
  `/student/modules?${new URLSearchParams(Object.entries(params).filter(([, v]) => v))}`
