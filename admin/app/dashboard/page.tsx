'use client'

import { useEffect, useState } from 'react'
import { StatsCard } from '@/components/dashboard/stats-card'
import { RecentActivity } from '@/components/dashboard/recent-activity'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FirebaseService } from '@/lib/firebase-service'
import { ContentStats } from '@/lib/types'
import { useAuth } from '@/contexts/auth-context'
import {
  FileText,
  Users,
  Gavel,
  BookOpen,
  Eye,
  TrendingUp,
  Plus,
  BarChart3,
} from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
  const [stats, setStats] = useState<ContentStats | null>(null)
  const [loading, setLoading] = useState(true)
  const { user, hasPermission } = useAuth()

  useEffect(() => {
    const loadStats = async () => {
      try {
        const contentStats = await FirebaseService.getContentStats()
        setStats(contentStats)
      } catch (error) {
        console.error('Error loading stats:', error)
      } finally {
        setLoading(false)
      }
    }

    loadStats()
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-gray-200 rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">
            Welcome back, {user?.displayName || user?.email?.split('@')[0] || 'Admin'}
          </p>
        </div>
        {hasPermission('editor') && (
          <div className="flex space-x-2">
            <Button asChild>
              <Link href="/dashboard/articles/new">
                <Plus className="w-4 h-4 mr-2" />
                New Article
              </Link>
            </Button>
          </div>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Articles"
          value={stats?.totalArticles || 0}
          description={`${stats?.publishedArticles || 0} published, ${stats?.draftArticles || 0} drafts`}
          icon={FileText}
          trend={{ value: 12, isPositive: true }}
        />
        <StatsCard
          title="Expert Opinions"
          value={stats?.totalExpertOpinions || 0}
          description="Published opinions"
          icon={Users}
          trend={{ value: 8, isPositive: true }}
        />
        <StatsCard
          title="Court Cases"
          value={stats?.totalCourtCases || 0}
          description="Documented cases"
          icon={Gavel}
          trend={{ value: 5, isPositive: true }}
        />
        <StatsCard
          title="Total Views"
          value={stats?.totalViews?.toLocaleString() || '0'}
          description="Across all content"
          icon={Eye}
          trend={{ value: 15, isPositive: true }}
        />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <RecentActivity activities={stats?.recentActivity || []} />
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {hasPermission('editor') && (
                <>
                  <Button asChild variant="outline" className="w-full justify-start">
                    <Link href="/dashboard/articles/new">
                      <FileText className="w-4 h-4 mr-2" />
                      Create Article
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full justify-start">
                    <Link href="/dashboard/opinions/new">
                      <Users className="w-4 h-4 mr-2" />
                      Add Expert Opinion
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full justify-start">
                    <Link href="/dashboard/cases/new">
                      <Gavel className="w-4 h-4 mr-2" />
                      Document Case
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full justify-start">
                    <Link href="/dashboard/trending">
                      <TrendingUp className="w-4 h-4 mr-2" />
                      Update Trending
                    </Link>
                  </Button>
                </>
              )}
              <Button asChild variant="outline" className="w-full justify-start">
                <Link href="/dashboard/analytics">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Analytics
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Content Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Content Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Articles</span>
                  <span className="text-sm font-medium">{stats?.totalArticles || 0}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Expert Opinions</span>
                  <span className="text-sm font-medium">{stats?.totalExpertOpinions || 0}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Court Cases</span>
                  <span className="text-sm font-medium">{stats?.totalCourtCases || 0}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Blog Posts</span>
                  <span className="text-sm font-medium">{stats?.totalBlogPosts || 0}</span>
                </div>
                <div className="border-t pt-3 mt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">Total Content</span>
                    <span className="text-sm font-bold text-[#ff9295]">
                      {(stats?.totalArticles || 0) + 
                       (stats?.totalExpertOpinions || 0) + 
                       (stats?.totalCourtCases || 0) + 
                       (stats?.totalBlogPosts || 0)}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
