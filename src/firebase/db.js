import { app, isFirebaseConfigured } from '@/firebase/config'

let firestorePromise = null

export const getDb = () => {
  if (!isFirebaseConfigured || !app) return Promise.resolve(null)
  if (!firestorePromise) {
    firestorePromise = import('firebase/firestore').then((module) => ({
      ...module,
      db: module.getFirestore(app),
    }))
  }
  return firestorePromise
}
