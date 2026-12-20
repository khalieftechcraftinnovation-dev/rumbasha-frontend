// Detail Daily Quiz satu siswa: rekap gabungan dan per mapel (GET /daily-quiz-reports/students/{id}).
import { useParams } from 'react-router-dom'

import useFetch from '@/hooks/useFetch'
import NotFoundPage from '@/pages/landing/not-found'
import { dailyQuizReportService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import { Page, PageHeader } from '@/shared/admin/common'
import DataTable from '@/shared/admin/components/DataTable'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { Button, useQuery } from '@/shared/ui'

import { duration, nm, num, rangeParams } from './constants'
import { periodText } from './overview'

const columns = [
  { title: 'Mapel', className: 'col-strong', render: (_, r) => r.label },
  { title: 'Quiz', className: 'col-muted', render: (_, r) => r.total_quizzes },
  { title: 'Rata-rata nilai', className: 'col-strong', render: (_, r) => num(r.average_score) },
  {
    title: 'Benar',
    className: 'col-muted col-nowrap',
    render: (_, r) => `${r.correct_count}/${r.total_questions} (${num(r.correct_percent, 0)}%)`
  },
  { title: 'Poin', className: 'col-muted', render: (_, r) => num(r.total_points, 0) },
  {
    title: 'Rata-rata durasi',
    className: 'col-muted col-nowrap',
    render: (_, r) => duration(r.average_duration_seconds)
  }
]

export default function StudentReport() {
  const { id } = useParams()
  const q = useQuery()
  const range = rangeParams(q)
  // Hasil ditandai dengan id siswanya: data siswa sebelumnya tidak boleh tampil saat id berganti
  const {
    data: fetched,
    loading,
    error,
    refetch
  } = useFetch(
    async () => ({ id, res: await dailyQuizReportService.student(id, range) }),
    [id, range.date_from, range.date_to]
  )

  if (error?.status === 404) return <NotFoundPage overlay />
  const data = fetched?.id === id ? fetched.res : null
  const student = data?.student
  const rows = data
    ? [
        { key: 'total', label: 'Semua mapel', ...data.total },
        ...(data.subjects ?? []).map((s) => ({
          key: s.subject?.id,
          label: s.subject?.name,
          ...s
        }))
      ]
    : []

  return (
    <Page>
      <div className="page-content">
        <PageHeader
          title={student?.name ?? 'Detail siswa'}
          desc={
            student
              ? [
                  student.student_code,
                  [nm(student.education_level), nm(student.grade)].filter(Boolean).join(' · '),
                  periodText(data.period)
                ]
                  .filter(Boolean)
                  .join(' · ')
              : ''
          }
          back="/admin/report-quiz?tipe=daily"
        />
        {error && (
          <ErrorNote>
            Gagal memuat laporan siswa: {errorText(error)}{' '}
            <Button variant="outline" size="sm" onClick={refetch}>
              Coba lagi
            </Button>
          </ErrorNote>
        )}
        <DataTable columns={columns} rows={rows} loading={loading} rowKey={(r) => r.key} />
      </div>
    </Page>
  )
}
