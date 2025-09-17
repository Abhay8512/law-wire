'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { FirebaseService, Article, TrendingTopic } from '@/lib/firebase-service'
import { Clock, Users } from 'lucide-react'

// Featured Article Component
export function FeaturedArticle() {
  const [article, setArticle] = useState<Article | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadFeaturedArticle = async () => {
      try {
        const articles = await FirebaseService.getFeaturedArticles(1)
        if (articles.length > 0) {
          setArticle(articles[0])
        }
      } catch (error) {
        console.error('Error loading featured article:', error)
      } finally {
        setLoading(false)
      }
    }

    loadFeaturedArticle()
  }, [])

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-6 md:mb-8">
        <div className="h-48 md:h-72 bg-gray-200 animate-pulse" />
        <div className="p-4 md:p-8 space-y-4">
          <div className="h-8 bg-gray-200 rounded animate-pulse" />
          <div className="h-4 bg-gray-200 rounded animate-pulse" />
          <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
        </div>
      </div>
    )
  }

  if (!article) {
    return (
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-6 md:mb-8 p-8 text-center">
        <p className="text-gray-500">No featured article available</p>
      </div>
    )
  }

  const formatTimeAgo = (date: Date) => {
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours} hours ago`
    
    const diffInDays = Math.floor(diffInHours / 24)
    return `${diffInDays} days ago`
  }

  return (
    <article className="bg-white rounded-2xl shadow-xl overflow-hidden mb-6 md:mb-8 group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
      <div className="relative overflow-hidden">
        {article.featuredImage ? (
          <Image
            src={article.featuredImage}
            alt={article.title}
            width={800}
            height={400}
            className="w-full h-48 md:h-72 object-cover group-hover:scale-110 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-48 md:h-72 bg-gradient-to-r from-[#ff9295] to-[#ffb3b6] flex items-center justify-center">
            <span className="text-white text-2xl font-bold">Law Wire</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        <div className="absolute top-4 md:top-6 right-4 md:right-6">
          <Badge className="bg-gradient-to-r from-[#ff9295] to-[#ffb3b6] text-white shadow-lg text-xs">
            {article.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
          </Badge>
        </div>
        <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 right-4 md:right-6">
          <div className="flex items-center space-x-2 text-white/80 text-xs md:text-sm mb-2">
            <Clock className="w-3 h-3 md:w-4 md:h-4" />
            <span>{formatTimeAgo(article.publishedAt || article.createdAt)}</span>
            <span>•</span>
            <span>5 min read</span>
          </div>
        </div>
      </div>

      <div className="p-4 md:p-8">
        <h1 className="text-xl md:text-3xl font-bold text-slate-800 mb-3 md:mb-4 leading-tight group-hover:text-[#ff9295] transition-colors duration-300">
          {article.title}
        </h1>

        <div className="flex items-center space-x-2 md:space-x-4 text-xs md:text-sm text-slate-600 mb-4 md:mb-6">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 md:w-8 md:h-8 bg-gradient-to-r from-[#ff9295] to-[#ffb3b6] rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">LW</span>
            </div>
            <span className="font-medium">{article.author}</span>
          </div>
          <span className="hidden md:inline">•</span>
          <span className="hidden md:inline">
            {article.publishedAt?.toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </span>
        </div>

        <p className="text-slate-700 leading-relaxed text-sm md:text-lg mb-4 md:mb-6">
          {article.excerpt}
        </p>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-3 sm:space-y-0">
          <div className="flex items-center space-x-2 md:space-x-4">
            <Button className="bg-[#ff9295] hover:bg-[#ff7a7e] text-white rounded-xl text-sm">
              Read Full Story
            </Button>
            <Button
              variant="outline"
              className="rounded-xl text-sm border-[#ff9295] text-[#ff9295] hover:bg-pink-50 bg-transparent"
            >
              Share
            </Button>
          </div>
          <div className="flex items-center space-x-2 text-slate-500">
            <Users className="w-3 h-3 md:w-4 md:h-4" />
            <span className="text-xs md:text-sm">{article.views} views</span>
          </div>
        </div>
      </div>
    </article>
  )
}

// Recent Articles Component
export function RecentArticles() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadArticles = async () => {
      try {
        const fetchedArticles = await FirebaseService.getPublishedArticles(4)
        setArticles(fetchedArticles)
      } catch (error) {
        console.error('Error loading articles:', error)
      } finally {
        setLoading(false)
      }
    }

    loadArticles()
  }, [])

  if (loading) {
    return (
      <div className="space-y-4 md:space-y-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-lg p-4 md:p-6">
            <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6">
              <div className="w-full md:w-48 h-32 bg-gray-200 rounded-xl animate-pulse" />
              <div className="flex-1 space-y-3">
                <div className="h-4 bg-gray-200 rounded animate-pulse" />
                <div className="h-6 bg-gray-200 rounded animate-pulse" />
                <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (articles.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
        <p className="text-gray-500">No articles available</p>
      </div>
    )
  }

  const formatTimeAgo = (date: Date) => {
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours} hours ago`
    
    const diffInDays = Math.floor(diffInHours / 24)
    return `${diffInDays} days ago`
  }

  return (
    <div className="space-y-4 md:space-y-6">
      {articles.map((article) => (
        <article
          key={article.id}
          className="bg-white rounded-2xl shadow-lg p-4 md:p-6 group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
        >
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6">
            {article.featuredImage ? (
              <Image
                src={article.featuredImage}
                alt={article.title}
                width={180}
                height={120}
                className="w-full md:w-48 h-32 object-cover rounded-xl flex-shrink-0 group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="w-full md:w-48 h-32 bg-gradient-to-r from-[#ff9295] to-[#ffb3b6] rounded-xl flex-shrink-0 flex items-center justify-center">
                <span className="text-white font-bold">LW</span>
              </div>
            )}
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant="secondary" className="bg-pink-100 text-[#ff9295] text-xs">
                  {article.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </Badge>
                <span className="text-xs text-slate-500">
                  {formatTimeAgo(article.publishedAt || article.createdAt)}
                </span>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-slate-800 mb-2 md:mb-3 group-hover:text-[#ff9295] transition-colors duration-300 leading-tight">
                {article.title}
              </h3>
              <p className="text-slate-600 text-sm mb-3 md:mb-4 leading-relaxed line-clamp-3">
                {article.excerpt}
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-2 sm:space-y-0">
                <div className="flex items-center space-x-2 text-xs md:text-sm text-slate-500">
                  <span>{article.author}</span>
                  <span>•</span>
                  <div className="flex items-center space-x-1">
                    <Users className="w-3 h-3" />
                    <span>{article.views} views</span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-[#ff9295] hover:bg-pink-50 rounded-lg text-sm"
                >
                  Read More →
                </Button>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

// Dynamic Trending Topics
export function DynamicTrendingTopics() {
  const [topics, setTopics] = useState<TrendingTopic[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadTopics = async () => {
      try {
        const fetchedTopics = await FirebaseService.getTrendingTopics()
        setTopics(fetchedTopics)
      } catch (error) {
        console.error('Error loading trending topics:', error)
      } finally {
        setLoading(false)
      }
    }

    loadTopics()
  }, [])

  if (loading || topics.length === 0) {
    // Fallback to static topics if no dynamic topics available
    return [
      "Supreme Court Verdict on Article 370",
      "New Criminal Laws Implementation", 
      "Digital India Act 2024",
      "Environmental Law Updates",
      "Corporate Governance Rules",
    ]
  }

  return topics.map(topic => topic.title)
}
