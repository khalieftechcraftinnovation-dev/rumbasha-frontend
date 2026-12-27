// Semua route panel admin (dimuat sebagai satu chunk terpisah).
// Data awal admin harus sudah masuk store sebelum halaman mana pun dirender.
import '@/shared/admin/data'

import { Route, Routes } from 'react-router-dom'

import AdminLayout from '@/layouts/admin/AdminLayout'
import AccessCodes from '@/pages/admin/access-codes'
import Coins from '@/pages/admin/coins'
import Dashboard from '@/pages/admin/dashboard'
import Images from '@/pages/admin/images'
import Leaderboard from '@/pages/admin/leaderboard'
import MasterData from '@/pages/admin/master-data'
import Materials from '@/pages/admin/materials'
import MaterialPage from '@/pages/admin/materials/MaterialPage'
import PasswordResets from '@/pages/admin/password-resets'
import Plans from '@/pages/admin/plans'
import Questions from '@/pages/admin/questions'
import QuestionImportPreviewPage from '@/pages/admin/questions/ImportPreviewPage'
import QuestionPage from '@/pages/admin/questions/QuestionPage'
import Quizzes from '@/pages/admin/quizzes'
import QuizPage from '@/pages/admin/quizzes/QuizPage'
import ReportQuiz from '@/pages/admin/report-quiz'
import ReportDetail from '@/pages/admin/report-quiz/ReportDetailPage'
import StudentReport from '@/pages/admin/report-quiz/StudentReportPage'
import Tasks from '@/pages/admin/tasks'
import Users from '@/pages/admin/users'
import ImportPreviewPage from '@/pages/admin/users/ImportPreviewPage'
import UserPage from '@/pages/admin/users/UserPage'
import NotFoundPage from '@/pages/landing/not-found'
import { Page } from '@/shared/admin/common'
import UnderConstruction from '@/shared/components/UnderConstruction'

// RUMATH sementara ditutup; halaman aslinya ada di pages/admin/rumath dan pages/admin/report-rumath.
// Belum ada backend-nya; kodenya tetap ada di pages/admin/leads dan pages/admin/landing-page.
const notAvailable = (
  <Page>
    <UnderConstruction
      back="/admin"
      title="Belum tersedia"
      body="Fitur ini sedang kami siapkan. Coba lagi nanti, ya."
    />
  </Page>
)

const rumathClosed = (
  <Page>
    <UnderConstruction back="/admin" />
  </Page>
)

export default function AdminRoutes() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="materials" element={<Materials />} />
        <Route path="materials/new" element={<MaterialPage />} />
        <Route path="materials/:id" element={<MaterialPage />} />
        <Route path="questions" element={<Questions />} />
        <Route path="questions/import" element={<QuestionImportPreviewPage />} />
        <Route path="questions/new" element={<QuestionPage />} />
        <Route path="questions/:id" element={<QuestionPage />} />
        <Route path="images" element={<Images />} />
        <Route path="master-data" element={<MasterData />} />
        <Route path="quizzes" element={<Quizzes />} />
        <Route path="quizzes/new" element={<QuizPage />} />
        <Route path="quizzes/:id" element={<QuizPage />} />
        <Route path="access-codes" element={<AccessCodes />} />
        <Route path="rumath/*" element={rumathClosed} />
        <Route path="leaderboard" element={<Leaderboard />} />
        <Route path="report-quiz" element={<ReportQuiz />} />
        <Route path="report-quiz/siswa/:id" element={<StudentReport />} />
        <Route path="report-quiz/:id" element={<ReportDetail />} />
        <Route path="report-rumath" element={rumathClosed} />
        <Route path="users" element={<Users />} />
        <Route path="users/import" element={<ImportPreviewPage />} />
        <Route path="users/new" element={<UserPage />} />
        <Route path="users/:id" element={<UserPage />} />
        <Route path="password-resets" element={<PasswordResets />} />
        <Route path="leads" element={notAvailable} />
        <Route path="coins" element={<Coins />} />
        <Route path="plans" element={<Plans />} />
        <Route path="landing-page" element={notAvailable} />
        <Route path="tasks" element={<Tasks />} />
      </Route>
      <Route path="*" element={<NotFoundPage overlay />} />
    </Routes>
  )
}
