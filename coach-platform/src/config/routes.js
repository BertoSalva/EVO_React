export const ROUTES = Object.freeze({
  home: '/',
  coachGettingStarted: '/coach-getting-started',
  login: '/login',
  register: '/register',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  reference: '/reference',
  coachesDirectory: '/coaches',
  coachProfile: (id) => `/coaches/${id}`,
  coachDashboard: '/coach',
  clientAccount: '/account',
  medical: '/medical',
  medicalDirectory: '/medicals',
  medicalInstitutions: '/medical-institutions',
  institutions: '/institutions',
  admin: '/admin',
  coachesSection: '/#coaches',
})

export function registerRoute(type) {
  return `${ROUTES.register}?type=${type}`
}

export function homeFor(role) {
  if (role === 'Admin') return ROUTES.admin
  if (role === 'Coach') return ROUTES.coachDashboard
  if (role === 'Client') return ROUTES.clientAccount
  if (role === 'Medical') return ROUTES.medical
  return ROUTES.home
}
