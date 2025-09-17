/**
 * Guest middleware
 * Redirects authenticated users away from guest-only pages (like login/register)
 */
export default defineNuxtRouteMiddleware(() => {
  const { isAuthenticated, isLoading } = useAuth()

  // Wait for auth initialization if still loading
  if (isLoading.value) {
    return
  }

  // Redirect to dashboard if already authenticated
  if (isAuthenticated.value) {
    return navigateTo('/dashboard')
  }
})

