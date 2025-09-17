import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  Timestamp,
  DocumentSnapshot,
} from 'firebase/firestore'
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from 'firebase/storage'
import { db, storage } from './firebase'
import {
  Article,
  ExpertOpinion,
  CourtCase,
  BlogPost,
  TrendingTopic,
  QuickLink,
  Newsletter,
  ContentStats,
  ActivityItem,
} from './types'

// Generic CRUD operations
export class FirebaseService {
  // Articles
  static async getArticles(
    status?: string,
    category?: string,
    limitCount = 10,
    lastDoc?: DocumentSnapshot
  ) {
    let q = query(collection(db, 'articles'), orderBy('createdAt', 'desc'))
    
    if (status) {
      q = query(q, where('status', '==', status))
    }
    
    if (category) {
      q = query(q, where('category', '==', category))
    }
    
    q = query(q, limit(limitCount))
    
    if (lastDoc) {
      q = query(q, startAfter(lastDoc))
    }
    
    const snapshot = await getDocs(q)
    return {
      articles: snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate(),
        updatedAt: doc.data().updatedAt?.toDate(),
        publishedAt: doc.data().publishedAt?.toDate(),
      })) as Article[],
      lastDoc: snapshot.docs[snapshot.docs.length - 1],
    }
  }

  static async getArticle(id: string): Promise<Article | null> {
    const docRef = doc(db, 'articles', id)
    const docSnap = await getDoc(docRef)
    
    if (docSnap.exists()) {
      const data = docSnap.data()
      return {
        id: docSnap.id,
        ...data,
        createdAt: data.createdAt?.toDate(),
        updatedAt: data.updatedAt?.toDate(),
        publishedAt: data.publishedAt?.toDate(),
      } as Article
    }
    
    return null
  }

  static async createArticle(article: Omit<Article, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'articles'), {
      ...article,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
      publishedAt: article.publishedAt ? Timestamp.fromDate(article.publishedAt) : null,
    })
    
    // Log activity
    await this.logActivity({
      type: 'article',
      action: 'created',
      title: article.title,
      author: article.author,
      timestamp: new Date(),
    })
    
    return docRef.id
  }

  static async updateArticle(id: string, updates: Partial<Article>): Promise<void> {
    const docRef = doc(db, 'articles', id)
    await updateDoc(docRef, {
      ...updates,
      updatedAt: Timestamp.now(),
      publishedAt: updates.publishedAt ? Timestamp.fromDate(updates.publishedAt) : null,
    })
    
    // Log activity
    if (updates.title) {
      await this.logActivity({
        type: 'article',
        action: 'updated',
        title: updates.title,
        author: updates.author || 'Unknown',
        timestamp: new Date(),
      })
    }
  }

  static async deleteArticle(id: string): Promise<void> {
    const article = await this.getArticle(id)
    if (article) {
      await deleteDoc(doc(db, 'articles', id))
      
      // Log activity
      await this.logActivity({
        type: 'article',
        action: 'deleted',
        title: article.title,
        author: article.author,
        timestamp: new Date(),
      })
    }
  }

  // Expert Opinions
  static async getExpertOpinions(limitCount = 10) {
    const q = query(
      collection(db, 'expertOpinions'),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    )
    
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate(),
      updatedAt: doc.data().updatedAt?.toDate(),
      publishedAt: doc.data().publishedAt?.toDate(),
    })) as ExpertOpinion[]
  }

  static async createExpertOpinion(opinion: Omit<ExpertOpinion, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'expertOpinions'), {
      ...opinion,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
      publishedAt: opinion.publishedAt ? Timestamp.fromDate(opinion.publishedAt) : null,
    })
    
    await this.logActivity({
      type: 'opinion',
      action: 'created',
      title: opinion.title,
      author: opinion.author,
      timestamp: new Date(),
    })
    
    return docRef.id
  }

  // Court Cases
  static async getCourtCases(limitCount = 10) {
    const q = query(
      collection(db, 'courtCases'),
      orderBy('dateOfJudgment', 'desc'),
      limit(limitCount)
    )
    
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      dateOfJudgment: doc.data().dateOfJudgment?.toDate(),
      createdAt: doc.data().createdAt?.toDate(),
      updatedAt: doc.data().updatedAt?.toDate(),
    })) as CourtCase[]
  }

  static async createCourtCase(courtCase: Omit<CourtCase, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'courtCases'), {
      ...courtCase,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
      dateOfJudgment: Timestamp.fromDate(courtCase.dateOfJudgment),
    })
    
    await this.logActivity({
      type: 'case',
      action: 'created',
      title: courtCase.title,
      author: 'System',
      timestamp: new Date(),
    })
    
    return docRef.id
  }

  // Trending Topics
  static async getTrendingTopics() {
    const q = query(
      collection(db, 'trendingTopics'),
      where('active', '==', true),
      orderBy('order', 'asc')
    )
    
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate(),
      updatedAt: doc.data().updatedAt?.toDate(),
    })) as TrendingTopic[]
  }

  static async updateTrendingTopics(topics: Omit<TrendingTopic, 'id' | 'createdAt' | 'updatedAt'>[]): Promise<void> {
    // Delete existing topics
    const existingTopics = await getDocs(collection(db, 'trendingTopics'))
    for (const doc of existingTopics.docs) {
      await deleteDoc(doc.ref)
    }
    
    // Add new topics
    for (const topic of topics) {
      await addDoc(collection(db, 'trendingTopics'), {
        ...topic,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      })
    }
  }

  // File Upload
  static async uploadFile(file: File, path: string): Promise<string> {
    const storageRef = ref(storage, path)
    const snapshot = await uploadBytes(storageRef, file)
    return await getDownloadURL(snapshot.ref)
  }

  static async deleteFile(url: string): Promise<void> {
    const fileRef = ref(storage, url)
    await deleteObject(fileRef)
  }

  // Analytics and Stats
  static async getContentStats(): Promise<ContentStats> {
    const [articles, opinions, cases, blogs, activities] = await Promise.all([
      getDocs(collection(db, 'articles')),
      getDocs(collection(db, 'expertOpinions')),
      getDocs(collection(db, 'courtCases')),
      getDocs(collection(db, 'blogPosts')),
      this.getRecentActivity(10),
    ])

    const publishedArticles = articles.docs.filter(doc => doc.data().status === 'published').length
    const draftArticles = articles.docs.filter(doc => doc.data().status === 'draft').length
    const totalViews = articles.docs.reduce((sum, doc) => sum + (doc.data().views || 0), 0)

    return {
      totalArticles: articles.size,
      publishedArticles,
      draftArticles,
      totalViews,
      totalExpertOpinions: opinions.size,
      totalCourtCases: cases.size,
      totalBlogPosts: blogs.size,
      recentActivity: activities,
    }
  }

  // Activity Logging
  static async logActivity(activity: Omit<ActivityItem, 'id'>): Promise<void> {
    await addDoc(collection(db, 'activities'), {
      ...activity,
      timestamp: Timestamp.fromDate(activity.timestamp),
    })
  }

  static async getRecentActivity(limitCount = 10): Promise<ActivityItem[]> {
    const q = query(
      collection(db, 'activities'),
      orderBy('timestamp', 'desc'),
      limit(limitCount)
    )
    
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      timestamp: doc.data().timestamp?.toDate(),
    })) as ActivityItem[]
  }
}
