export default function reportRumathColumns({ head, keys }) {
  return head.map((h, i) => ({
    head: h,
    className: i === 0 ? 'col-strong' : 'col-muted',
    cell: (r) => r[keys[i]]
  }))
}
