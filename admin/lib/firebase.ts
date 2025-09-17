import { initializeApp, getApps } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDGxznD9Vnli9dIlY-vcMbLlnNajHbXmgA",
  authDomain: "law-wire.firebaseapp.com",
  projectId: "law-wire",
  storageBucket: "law-wire.firebasestorage.app",
  messagingSenderId: "45025757723",
  appId: "1:45025757723:web:f468a480d0dc98b30786be"
}

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]

// Initialize Firebase services
export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)

export default app
