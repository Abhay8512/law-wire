import {
  collection,
  getDocs,
  query,
  where,
  orderBy,
  limit,
} from 'firebase/firestore'
import { db } from './firebase'

export interface Article {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string
  author: string
  category: string
  tags: string[]
  featuredImage?: string
  status: 'draft' | 'published' | 'archived'
  publishedAt?: Date
  createdAt: Date
  updatedAt: Date
  views: number
  featured: boolean
}

export interface TrendingTopic {
  id: string
  title: string
  url?: string
  order: number
  active: boolean
}

export class FirebaseService {
  // Get published articles
  static async getPublishedArticles(limitCount = 10): Promise<Article[]> {
    try {
      const q = query(
        collection(db, 'articles'),
        where('status', '==', 'published'),
        orderBy('publishedAt', 'desc'),
        limit(limitCount)
      )
      
      const snapshot = await getDocs(q)
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate(),
        updatedAt: doc.data().updatedAt?.toDate(),
        publishedAt: doc.data().publishedAt?.toDate(),
      })) as Article[]
    } catch (error) {
      console.error('Error fetching articles:', error)
      return []
    }
  }

  // Get featured articles
  static async getFeaturedArticles(limitCount = 5): Promise<Article[]> {
    try {
      const q = query(
        collection(db, 'articles'),
        where('status', '==', 'published'),
        where('featured', '==', true),
        orderBy('publishedAt', 'desc'),
        limit(limitCount)
      )
      
      const snapshot = await getDocs(q)
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate(),
        updatedAt: doc.data().updatedAt?.toDate(),
        publishedAt: doc.data().publishedAt?.toDate(),
      })) as Article[]
    } catch (error) {
      console.error('Error fetching featured articles:', error)
      return []
    }
  }

  // Get articles by category
  static async getArticlesByCategory(category: string, limitCount = 10): Promise<Article[]> {
    try {
      const q = query(
        collection(db, 'articles'),
        where('status', '==', 'published'),
        where('category', '==', category),
        orderBy('publishedAt', 'desc'),
        limit(limitCount)
      )
      
      const snapshot = await getDocs(q)
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate(),
        updatedAt: doc.data().updatedAt?.toDate(),
        publishedAt: doc.data().publishedAt?.toDate(),
      })) as Article[]
    } catch (error) {
      console.error('Error fetching articles by category:', error)
      return []
    }
  }

  // Get trending topics
  static async getTrendingTopics(): Promise<TrendingTopic[]> {
    try {
      const q = query(
        collection(db, 'trendingTopics'),
        where('active', '==', true),
        orderBy('order', 'asc')
      )
      
      const snapshot = await getDocs(q)
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as TrendingTopic[]
    } catch (error) {
      console.error('Error fetching trending topics:', error)
      return []
    }
  }
}
