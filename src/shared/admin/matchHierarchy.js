export const matchHierarchy = (q, r) =>
  ['mapel', 'bidang', 'bab', 'subbab'].every(
    (k) => !q.get(k) || (r[k] ?? r.detail?.[k]) === q.get(k)
  )
