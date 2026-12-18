export default function reportRumathColumns({ head, keys }) {
  return head.map((h, i) => ({
    title: h,
    className: i === 0 ? 'col-strong' : 'col-muted',
    render: (_, r) => r[keys[i]]
  }))
}
