import { getDb } from '@/firebase/db'

const toProfileData = (user) => ({
  uid: user.uid,
  displayName: user.displayName ?? '',
  email: user.email ?? '',
  photoURL: user.photoURL ?? '',
  emailVerified: user.emailVerified ?? false,
  providers: user.providerData?.map((provider) => provider.providerId) ?? [],
})

export const fetchUserProfile = async (uid) => {
  if (!uid) return null
  const firestore = await getDb()
  if (!firestore) return null

  const snapshot = await firestore.getDoc(firestore.doc(firestore.db, 'users', uid))
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null
}

export const createUserProfile = async (user) => {
  if (!user) return null
  const firestore = await getDb()
  if (!firestore) return null

  const reference = firestore.doc(firestore.db, 'users', user.uid)
  await firestore.setDoc(reference, {
    ...toProfileData(user),
    role: 'member',
    createdAt: firestore.serverTimestamp(),
    updatedAt: firestore.serverTimestamp(),
    lastLoginAt: firestore.serverTimestamp(),
  })

  return fetchUserProfile(user.uid)
}

export const updateUserProfile = async (user) => {
  if (!user) return null
  const firestore = await getDb()
  if (!firestore) return null

  const reference = firestore.doc(firestore.db, 'users', user.uid)
  await firestore.setDoc(
    reference,
    {
      ...toProfileData(user),
      updatedAt: firestore.serverTimestamp(),
      lastLoginAt: firestore.serverTimestamp(),
    },
    { merge: true },
  )

  return fetchUserProfile(user.uid)
}

export const syncUserProfile = async (user, { isNew = false } = {}) => {
  if (!user) return null
  if (isNew) return createUserProfile(user)

  const existing = await fetchUserProfile(user.uid)
  return existing ? updateUserProfile(user) : createUserProfile(user)
}

export const checkAdminAccess = async (uid) => {
  if (!uid) return false
  const firestore = await getDb()
  if (!firestore) return false

  const [adminSnapshot, profileSnapshot] = await Promise.all([
    firestore.getDoc(firestore.doc(firestore.db, 'admins', uid)),
    firestore.getDoc(firestore.doc(firestore.db, 'users', uid)),
  ])

  return adminSnapshot.exists() || String(profileSnapshot.data()?.role ?? '').toLowerCase() === 'admin'
}
