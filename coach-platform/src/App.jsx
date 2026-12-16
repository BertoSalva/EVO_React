import React from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ROUTES } from '@/config/routes'
import { AuthProvider } from '@/context/AuthContext'
import { SourceSurveyModal } from '@/components/auth/SourceSurveyModal'
import { RequireRole } from '@/routes/RequireRole'
import { AdminDashboardPage } from '@/pages/admin/AdminDashboardPage'
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage'
import { LoginPage } from '@/pages/auth/LoginPage'
import { RegisterPage } from '@/pages/auth/RegisterPage'
import { ResetPasswordPage } from '@/pages/auth/ResetPasswordPage'
import { ClientAccountPage } from '@/pages/ClientAccountPage'
import { CoachDashboardPage } from '@/pages/coach/CoachDashboardPage'
import { CoachGettingStartedPage } from '@/pages/CoachGettingStartedPage'
import { CoachProfilePage } from '@/pages/CoachProfilePage'
import { HomePage } from '@/pages/HomePage'
import { InstitutionsDirectoryPage } from '@/pages/InstitutionsDirectoryPage'
import { MedicalDashboardPage } from '@/pages/medical/MedicalDashboardPage'
import { MedicalDirectoryPage } from '@/pages/MedicalDirectoryPage'
import { MedicalInstitutionsPage } from '@/pages/MedicalInstitutionsPage'
import { ReferencePage } from '@/pages/ReferencePage'

export function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AuthProvider>
        <SourceSurveyModal />
        <Routes>
          <Route path={ROUTES.home} element={<HomePage />} />
          <Route path={ROUTES.coachGettingStarted} element={<CoachGettingStartedPage />} />
          <Route path={ROUTES.login} element={<LoginPage />} />
          <Route path={ROUTES.register} element={<RegisterPage />} />
          <Route path={ROUTES.forgotPassword} element={<ForgotPasswordPage />} />
          <Route path={ROUTES.resetPassword} element={<ResetPasswordPage />} />
          <Route path={ROUTES.reference} element={<ReferencePage />} />
          <Route path={ROUTES.medicalDirectory} element={<MedicalDirectoryPage />} />
          <Route path={ROUTES.medicalInstitutions} element={<MedicalInstitutionsPage />} />
          <Route path={ROUTES.institutions} element={<InstitutionsDirectoryPage />} />
          <Route path="/coaches/:id" element={<CoachProfilePage />} />
          <Route path={ROUTES.coachDashboard} element={<RequireRole role="Coach"><CoachDashboardPage /></RequireRole>} />
          <Route path={ROUTES.clientAccount} element={<RequireRole role="Client"><ClientAccountPage /></RequireRole>} />
          <Route path={ROUTES.admin} element={<RequireRole role="Admin"><AdminDashboardPage /></RequireRole>} />
          <Route path={ROUTES.medical} element={<RequireRole role="Medical"><MedicalDashboardPage /></RequireRole>} />
          <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
