import { ArticleForm } from '@/components/articles/article-form'
import { ProtectedRoute } from '@/components/auth/protected-route'

export default function NewArticlePage() {
  return (
    <ProtectedRoute requiredRole="editor">
      <ArticleForm />
    </ProtectedRoute>
  )
}
