import DataTable from '@/shared/admin/components/DataTable'

import imageColumns from './ImageColumns'

export default function ImageTable({ actions, ...props }) {
  return <DataTable columns={imageColumns({ actions })} {...props} />
}
