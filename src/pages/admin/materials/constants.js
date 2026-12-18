export const STATUS_LABEL = { published: 'Publish', draft: 'Draft' }

export const STATUS_FILTER = [
  { value: 'published', label: 'Publish' },
  { value: 'draft', label: 'Draft' }
]

export const MAX_PDF_MB = 20

/** Letak modul dengan nama per level; list dan detail sama-sama memakai `placement`. */
export const placementOf = (m) => m.placement ?? {}
