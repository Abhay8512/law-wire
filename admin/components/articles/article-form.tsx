'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { RichTextEditor } from '@/components/editor/rich-text-editor'
import { FirebaseService } from '@/lib/firebase-service'
import { Article, ArticleCategory } from '@/lib/types'
import { useAuth } from '@/contexts/auth-context'
import { useToast } from '@/components/ui/use-toast'
import { slugify } from '@/lib/utils'
import { Save, Eye, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

interface ArticleFormProps {
  article?: Article
  isEditing?: boolean
}

const categories: { value: ArticleCategory; label: string }[] = [
  { value: 'supreme-court', label: 'Supreme Court' },
  { value: 'high-court', label: 'High Court' },
  { value: 'legal-news', label: 'Legal News' },
  { value: 'case-analysis', label: 'Case Analysis' },
  { value: 'breaking-news', label: 'Breaking News' },
  { value: 'expert-opinion', label: 'Expert Opinion' },
]

export function ArticleForm({ article, isEditing = false }: ArticleFormProps) {
  const [formData, setFormData] = useState({
    title: article?.title || '',
    slug: article?.slug || '',
    excerpt: article?.excerpt || '',
    content: article?.content || '',
    author: article?.author || '',
    category: article?.category || 'legal-news' as ArticleCategory,
    tags: article?.tags?.join(', ') || '',
    featuredImage: article?.featuredImage || '',
    status: article?.status || 'draft' as const,
    featured: article?.featured || false,
    seoTitle: article?.seoTitle || '',
    seoDescription: article?.seoDescription || '',
  })
  
  const [loading, setLoading] = useState(false)
  const [previewMode, setPreviewMode] = useState(false)
  const { user } = useAuth()
  const { toast } = useToast()
  const router = useRouter()

  // Auto-generate slug from title
  useEffect(() => {
    if (formData.title && !isEditing) {
      setFormData(prev => ({
        ...prev,
        slug: slugify(formData.title)
      }))
    }
  }, [formData.title, isEditing])

  // Auto-generate SEO title from title
  useEffect(() => {
    if (formData.title && !formData.seoTitle) {
      setFormData(prev => ({
        ...prev,
        seoTitle: formData.title
      }))
    }
  }, [formData.title, formData.seoTitle])

  const handleSubmit = async (status: 'draft' | 'published') => {
    if (!formData.title.trim() || !formData.content.trim()) {
      toast({
        title: 'Validation Error',
        description: 'Title and content are required.',
        variant: 'destructive',
      })
      return
    }

    setLoading(true)

    try {
      const articleData = {
        ...formData,
        status,
        author: formData.author || user?.displayName || user?.email || 'Anonymous',
        authorId: user?.id || '',
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(Boolean),
        views: article?.views || 0,
        featured: formData.featured,
        publishedAt: status === 'published' ? new Date() : article?.publishedAt,
        images: [], // TODO: Extract images from content
      }

      if (isEditing && article) {
        await FirebaseService.updateArticle(article.id, articleData)
        toast({
          title: 'Article updated',
          description: `Article has been ${status === 'published' ? 'published' : 'saved as draft'}.`,
        })
      } else {
        const id = await FirebaseService.createArticle(articleData)
        toast({
          title: 'Article created',
          description: `Article has been ${status === 'published' ? 'published' : 'saved as draft'}.`,
        })
        router.push(`/dashboard/articles/${id}`)
        return
      }

      router.push('/dashboard/articles')
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to save article.',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  if (previewMode) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => setPreviewMode(false)}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Editor
          </Button>
        </div>
        
        <Card>
          <CardContent className="pt-6">
            <article className="prose prose-lg max-w-none">
              <h1>{formData.title}</h1>
              <p className="lead text-gray-600">{formData.excerpt}</p>
              <div className="text-sm text-gray-500 mb-6">
                By {formData.author} • {formData.category}
              </div>
              <div dangerouslySetInnerHTML={{ __html: formData.content }} />
            </article>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" asChild>
            <Link href="/dashboard/articles">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Articles
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {isEditing ? 'Edit Article' : 'Create Article'}
            </h1>
            <p className="text-gray-600">
              {isEditing ? 'Update your article content' : 'Write and publish a new article'}
            </p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button
            variant="outline"
            onClick={() => setPreviewMode(true)}
          >
            <Eye className="w-4 h-4 mr-2" />
            Preview
          </Button>
          <Button
            variant="outline"
            onClick={() => handleSubmit('draft')}
            disabled={loading}
          >
            <Save className="w-4 h-4 mr-2" />
            Save Draft
          </Button>
          <Button
            onClick={() => handleSubmit('published')}
            disabled={loading}
            className="bg-[#ff9295] hover:bg-[#ff7a7e]"
          >
            {loading ? 'Publishing...' : 'Publish'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title */}
          <Card>
            <CardHeader>
              <CardTitle>Article Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="Enter article title..."
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="slug">URL Slug</Label>
                <Input
                  id="slug"
                  value={formData.slug}
                  onChange={(e) => handleInputChange('slug', e.target.value)}
                  placeholder="article-url-slug"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="excerpt">Excerpt</Label>
                <Textarea
                  id="excerpt"
                  value={formData.excerpt}
                  onChange={(e) => handleInputChange('excerpt', e.target.value)}
                  placeholder="Brief description of the article..."
                  className="mt-1"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Content Editor */}
          <div>
            <Label className="text-base font-semibold">Content *</Label>
            <div className="mt-2">
              <RichTextEditor
                content={formData.content}
                onChange={(content) => handleInputChange('content', content)}
                placeholder="Start writing your article..."
              />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Publishing Options */}
          <Card>
            <CardHeader>
              <CardTitle>Publishing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="author">Author</Label>
                <Input
                  id="author"
                  value={formData.author}
                  onChange={(e) => handleInputChange('author', e.target.value)}
                  placeholder="Author name"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="category">Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => handleInputChange('category', value)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="tags">Tags</Label>
                <Input
                  id="tags"
                  value={formData.tags}
                  onChange={(e) => handleInputChange('tags', e.target.value)}
                  placeholder="tag1, tag2, tag3"
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Separate tags with commas
                </p>
              </div>

              <div>
                <Label htmlFor="featuredImage">Featured Image URL</Label>
                <Input
                  id="featuredImage"
                  value={formData.featuredImage}
                  onChange={(e) => handleInputChange('featuredImage', e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="mt-1"
                />
              </div>
            </CardContent>
          </Card>

          {/* SEO Settings */}
          <Card>
            <CardHeader>
              <CardTitle>SEO Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="seoTitle">SEO Title</Label>
                <Input
                  id="seoTitle"
                  value={formData.seoTitle}
                  onChange={(e) => handleInputChange('seoTitle', e.target.value)}
                  placeholder="SEO optimized title"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="seoDescription">SEO Description</Label>
                <Textarea
                  id="seoDescription"
                  value={formData.seoDescription}
                  onChange={(e) => handleInputChange('seoDescription', e.target.value)}
                  placeholder="SEO meta description"
                  className="mt-1"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
