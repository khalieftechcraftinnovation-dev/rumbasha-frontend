// Semua route area siswa (dimuat sebagai satu chunk terpisah).
// Data awal siswa harus sudah masuk store sebelum halaman mana pun dirender.
import '@/shared/student/data'

import { Route, Routes } from 'react-router-dom'

import StudentLayout from '@/layouts/student/StudentLayout'
import NotFoundPage from '@/pages/landing/not-found'
import DailyQuiz from '@/pages/student/daily-quiz'
import Home from '@/pages/student/dashboard'
import Exams from '@/pages/student/exams'
import Leaderboard from '@/pages/student/leaderboard'
import Modules from '@/pages/student/modules'
import ModuleReader from '@/pages/student/modules/reader'
import Notifications from '@/pages/student/notifications'
import Plans from '@/pages/student/plans'
import Profile from '@/pages/student/profile'
import ProfileDetails from '@/pages/student/profile/details'
import History from '@/pages/student/profile/history'
import Play from '@/pages/student/quiz'
import Result from '@/pages/student/results'
import Review from '@/pages/student/results/review'
import Search from '@/pages/student/search'
import UnderConstruction from '@/shared/components/UnderConstruction'
import { StudentPage } from '@/shared/student/ui'

// RUMATH sementara ditutup; halaman aslinya ada di pages/student/rumath.
const rumathClosed = (
  <StudentPage title="RUMATH">
    <UnderConstruction back="/student" />
  </StudentPage>
)

export default function StudentRoutes() {
  return (
    <Routes>
      {/* Layar pengerjaan memakai seluruh layar, tanpa menu */}
      <Route path="quiz/:id" element={<Play />} />
      <Route element={<StudentLayout />}>
        <Route index element={<Home />} />
        <Route path="modules" element={<Modules />} />
        <Route path="modules/:id" element={<ModuleReader />} />
        <Route path="daily-quiz" element={<DailyQuiz />} />
        <Route path="exams" element={<Exams />} />
        <Route path="rumath/*" element={rumathClosed} />
        <Route path="results/:id" element={<Result />} />
        <Route path="results/:id/review" element={<Review />} />
        <Route path="leaderboard" element={<Leaderboard />} />
        <Route path="plans" element={<Plans />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="profile" element={<Profile />} />
        <Route path="profile/details" element={<ProfileDetails />} />
        <Route path="profile/history" element={<History />} />
        <Route path="search" element={<Search />} />
      </Route>
      <Route path="*" element={<NotFoundPage overlay />} />
    </Routes>
  )
}
