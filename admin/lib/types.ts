export interface User {
  id: string
  email: string
  displayName?: string
  role: 'admin' | 'editor' | 'viewer'
  createdAt: Date
  lastLogin?: Date
}

export interface Article {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string
  author: string
  authorId: string
  category: ArticleCategory
  tags: string[]
  featuredImage?: string
  images: string[]
  status: 'draft' | 'published' | 'archived'
  publishedAt?: Date
  createdAt: Date
  updatedAt: Date
  views: number
  featured: boolean
  seoTitle?: string
  seoDescription?: string
}

export interface ExpertOpinion {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string
  author: string
  authorId: string
  authorTitle: string
  authorImage?: string
  category: 'opinion' | 'analysis' | 'commentary'
  tags: string[]
  readTime: number
  status: 'draft' | 'published' | 'archived'
  publishedAt?: Date
  createdAt: Date
  updatedAt: Date
  views: number
}

export interface CourtCase {
  id: string
  title: string
  slug: string
  caseNumber: string
  court: string
  judges: string[]
  parties: {
    petitioner: string
    respondent: string
  }
  category: CaseCategory
  summary: string
  fullText: string
  dateOfJudgment: Date
  status: 'pending' | 'decided' | 'archived'
  tags: string[]
  attachments: string[]
  createdAt: Date
  updatedAt: Date
  views: number
}

export interface BlogPost {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string
  author: string
  authorId: string
  category: string
  tags: string[]
  featuredImage?: string
  status: 'draft' | 'published' | 'archived'
  publishedAt?: Date
  createdAt: Date
  updatedAt: Date
  views: number
}

export interface TrendingTopic {
  id: string
  title: string
  url?: string
  order: number
  active: boolean
  createdAt: Date
  updatedAt: Date
}

export interface QuickLink {
  id: string
  label: string
  url: string
  icon: string
  order: number
  active: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Newsletter {
  id: string
  subject: string
  content: string
  recipients: string[]
  status: 'draft' | 'sent' | 'scheduled'
  scheduledAt?: Date
  sentAt?: Date
  createdAt: Date
  updatedAt: Date
  openRate?: number
  clickRate?: number
}

export type ArticleCategory = 
  | 'supreme-court'
  | 'high-court'
  | 'legal-news'
  | 'case-analysis'
  | 'breaking-news'
  | 'expert-opinion'

export type CaseCategory =
  | 'constitutional'
  | 'criminal'
  | 'civil'
  | 'commercial'
  | 'family'
  | 'tax'
  | 'labor'
  | 'environmental'
  | 'intellectual-property'

export interface ContentStats {
  totalArticles: number
  publishedArticles: number
  draftArticles: number
  totalViews: number
  totalExpertOpinions: number
  totalCourtCases: number
  totalBlogPosts: number
  recentActivity: ActivityItem[]
}

export interface ActivityItem {
  id: string
  type: 'article' | 'opinion' | 'case' | 'blog'
  action: 'created' | 'updated' | 'published' | 'deleted'
  title: string
  author: string
  timestamp: Date
}
