/**
 * Authentication middleware
 * Protects routes that require authentication
 */
export default defineNuxtRouteMiddleware((to) => {
  const { isAuthenticated, isLoading } = useAuth()

  // Wait for auth initialization if still loading
  if (isLoading.value) {
    return
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated.value) {
    const returnUrl = to.fullPath !== '/' ? to.fullPath : undefined
    const query = returnUrl ? { redirect: returnUrl } : {}
    
    return navigateTo({
      path: '/login',
      query
    })
  }
})

