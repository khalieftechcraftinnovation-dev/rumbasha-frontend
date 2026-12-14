import { Table } from '@/shared/admin/common'

import imageColumns from './ImageColumns'

export default function ImageTable({ actions, ...props }) {
  return <Table columns={imageColumns({ actions })} {...props} />
}
