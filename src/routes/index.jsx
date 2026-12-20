import { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'

import RouteError from '@/components/common/RouteError'
import AuthLayout from '@/layouts/auth/AuthLayout'
import MainLayout from '@/layouts/main/MainLayout'

import { GuestRoute, ProtectedRoute } from './guards'
import { PATHS } from './paths'

// Code-splitting per halaman
const HomePage = lazy(() => import('@/pages/landing/home'))
const PricingPage = lazy(() => import('@/pages/landing/pricing'))
const AlumniPage = lazy(() => import('@/pages/landing/alumni'))
const AlumniStoryPage = lazy(() => import('@/pages/landing/alumni-story'))
const ProgramPage = lazy(() => import('@/pages/landing/program'))
const QuizTrialPage = lazy(() => import('@/pages/landing/quiz-trial'))
const LoginPage = lazy(() => import('@/pages/landing/login'))
const DashboardPage = lazy(() => import('@/pages/landing/dashboard'))
const StaticPage = lazy(() => import('@/pages/landing/static'))
const NotFoundPage = lazy(() => import('@/pages/landing/not-found'))
const AdminRoutes = lazy(() => import('./admin'))
const StudentRoutes = lazy(() => import('./student'))

const router = createBrowserRouter([
  {
    // Fallback error global (menggantikan layar error bawaan React Router).
    // Panel admin/siswa punya ErrorBoundary sendiri di layout agar sidebar tetap tampil.
    errorElement: <RouteError />,
    children: [
      // Halaman publik dengan PromoBar + Navbar + Footer
      {
        element: <MainLayout />,
        children: [
          { path: PATHS.HOME, element: <HomePage /> },
          { path: PATHS.PRICING, element: <PricingPage /> },
          { path: PATHS.ALUMNI, element: <AlumniPage /> },
          { path: PATHS.ALUMNI_STORY, element: <AlumniStoryPage /> },
          // Halaman tambahan (tidak ada di situs asli, dipertahankan)
          { path: PATHS.PROGRAM, element: <ProgramPage /> },
          { path: PATHS.TERMS, element: <StaticPage titleKey="footer.helpLinks.terms" /> },
          { path: PATHS.PRIVACY, element: <StaticPage titleKey="footer.helpLinks.privacy" /> },
          {
            element: <ProtectedRoute />,
            children: [{ path: PATHS.DASHBOARD, element: <DashboardPage /> }]
          }
        ]
      },
      // Halaman tanpa layout situs (quiz punya header sendiri, login layar penuh, 404 bawaan)
      {
        element: <AuthLayout />,
        children: [
          { path: PATHS.QUIZ_TRIAL, element: <QuizTrialPage /> },
          { path: PATHS.TRIAL, element: <QuizTrialPage /> },
          {
            element: <GuestRoute />,
            children: [{ path: PATHS.LOGIN, element: <LoginPage /> }]
          },
          {
            // Panel admin: dilindungi seperti aslinya (/login?next=/admin).
            element: <ProtectedRoute roles={['admin', 'super_admin']} />,
            children: [{ path: PATHS.ADMIN, element: <AdminRoutes /> }]
          },
          {
            // Area siswa.
            element: <ProtectedRoute roles={['student']} />,
            children: [{ path: PATHS.STUDENT, element: <StudentRoutes /> }]
          },
          { path: PATHS.NOT_FOUND, element: <NotFoundPage /> }
        ]
      }
    ]
  }
])

export default router
