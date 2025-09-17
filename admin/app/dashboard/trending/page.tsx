import { TrendingManager } from '@/components/trending/trending-manager'
import { ProtectedRoute } from '@/components/auth/protected-route'

export default function TrendingPage() {
  return (
    <ProtectedRoute requiredRole="editor">
      <TrendingManager />
    </ProtectedRoute>
  )
}
