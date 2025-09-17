import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from 'firebase/auth'
import { doc, getDoc, setDoc, updateDoc, Timestamp } from 'firebase/firestore'
import { auth, db } from './firebase'
import { User } from './types'

export class AuthService {
  static async signIn(email: string, password: string): Promise<User> {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      const firebaseUser = userCredential.user
      
      // Get or create user document
      const userDoc = await this.getUserDocument(firebaseUser.uid)
      
      if (!userDoc) {
        // Create new user document
        const newUser: Omit<User, 'id'> = {
          email: firebaseUser.email!,
          displayName: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Admin User',
          role: 'viewer', // Default role
          createdAt: new Date(),
          lastLogin: new Date(),
        }

        const userDocData: any = {
          email: newUser.email,
          role: newUser.role,
          createdAt: Timestamp.fromDate(newUser.createdAt),
          lastLogin: Timestamp.fromDate(newUser.lastLogin),
        }

        // Only add displayName if it's not undefined
        if (newUser.displayName) {
          userDocData.displayName = newUser.displayName
        }

        await setDoc(doc(db, 'users', firebaseUser.uid), userDocData)
        
        return { id: firebaseUser.uid, ...newUser }
      } else {
        // Update last login
        await updateDoc(doc(db, 'users', firebaseUser.uid), {
          lastLogin: Timestamp.now(),
        })
        
        return userDoc
      }
    } catch (error: any) {
      throw new Error(error.message || 'Failed to sign in')
    }
  }

  static async signOut(): Promise<void> {
    try {
      await signOut(auth)
    } catch (error: any) {
      throw new Error(error.message || 'Failed to sign out')
    }
  }

  static async getCurrentUser(): Promise<User | null> {
    return new Promise((resolve) => {
      const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        unsubscribe()
        
        if (firebaseUser) {
          const userDoc = await this.getUserDocument(firebaseUser.uid)
          resolve(userDoc)
        } else {
          resolve(null)
        }
      })
    })
  }

  static onAuthStateChanged(callback: (user: User | null) => void) {
    return onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userDoc = await this.getUserDocument(firebaseUser.uid)
        callback(userDoc)
      } else {
        callback(null)
      }
    })
  }

  private static async getUserDocument(uid: string): Promise<User | null> {
    try {
      const userDocRef = doc(db, 'users', uid)
      const userDocSnap = await getDoc(userDocRef)
      
      if (userDocSnap.exists()) {
        const data = userDocSnap.data()
        return {
          id: userDocSnap.id,
          email: data.email,
          displayName: data.displayName,
          role: data.role,
          createdAt: data.createdAt?.toDate(),
          lastLogin: data.lastLogin?.toDate(),
        }
      }
      
      return null
    } catch (error) {
      console.error('Error getting user document:', error)
      return null
    }
  }

  static async updateUserRole(userId: string, role: User['role']): Promise<void> {
    try {
      await updateDoc(doc(db, 'users', userId), { role })
    } catch (error: any) {
      throw new Error(error.message || 'Failed to update user role')
    }
  }

  static hasPermission(user: User | null, requiredRole: User['role']): boolean {
    if (!user) return false
    
    const roleHierarchy = {
      viewer: 0,
      editor: 1,
      admin: 2,
    }
    
    return roleHierarchy[user.role] >= roleHierarchy[requiredRole]
  }
}
