import { initializeApp, getApps } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const apiKey = import.meta.env.VITE_FIREBASE_API_KEY || ''

export const firebaseReady = Boolean(apiKey && apiKey.length > 10)

const firebaseConfig = {
  apiKey:            apiKey,
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN        || '',
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID         || '',
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET     || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId:             import.meta.env.VITE_FIREBASE_APP_ID             || '',
}

let app, auth, db, storage

try {
  if (firebaseReady) {
    app     = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]
    auth    = getAuth(app)
    db      = getFirestore(app)
    storage = getStorage(app)
  }
} catch (e) {
  console.warn('Firebase init skipped:', e.message)
}

export { app, auth, db, storage }
