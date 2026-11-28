import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { auth, googleProvider, isFirebaseConfigured } from '@/firebase/config'
import { checkAdminAccess, fetchUserProfile, syncUserProfile } from '@/services/userProfile'

const errorMessages = {
  'app/not-configured':
    'Firebase is not configured yet. Add your credentials to the .env file and restart the dev server.',
  'auth/invalid-email': 'That email address looks invalid.',
  'auth/missing-email': 'Please enter your email address.',
  'auth/user-disabled': 'This account has been disabled.',
  'auth/user-not-found': 'No account found with that email.',
  'auth/wrong-password': 'Incorrect password. Please try again.',
  'auth/invalid-credential': 'Incorrect email or password. Please try again.',
  'auth/invalid-login-credentials': 'Incorrect email or password. Please try again.',
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/weak-password': 'Password should be at least 6 characters.',
  'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
  'auth/network-request-failed': 'Network error. Check your connection and try again.',
  'auth/popup-closed-by-user': 'Google sign-in was cancelled.',
  'auth/cancelled-popup-request': 'Google sign-in was cancelled.',
  'auth/popup-blocked': 'The sign-in popup was blocked. Allow popups and try again.',
  'auth/operation-not-allowed': 'This sign-in method is not enabled in your Firebase project.',
  'auth/account-exists-with-different-credential':
    'An account already exists with this email using another sign-in method.',
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const profile = ref(null)
  const isAdmin = ref(false)
  const loading = ref(false)
  const initialized = ref(false)
  const error = ref('')
  const profileError = ref('')

  let resolveReady
  const readyPromise = new Promise((resolve) => {
    resolveReady = resolve
  })

  const isAuthenticated = computed(() => Boolean(user.value))

  const displayName = computed(
    () => user.value?.displayName || user.value?.email?.split('@')[0] || 'Member',
  )

  const initials = computed(() => {
    const source = user.value?.displayName || user.value?.email || ''
    if (!source) return 'GM'
    return source
      .split(/[\s@._-]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase()
  })

  const resolveError = (code) => errorMessages[code] || 'Something went wrong. Please try again.'

  const loadProfile = async (currentUser) => {
    try {
      profile.value = await fetchUserProfile(currentUser.uid)
      profileError.value = ''
    } catch (err) {
      profileError.value = err?.message || 'Unable to load your profile.'
    }
  }

  const syncProfile = async (currentUser, options) => {
    try {
      profile.value = await syncUserProfile(currentUser, options)
      profileError.value = ''
    } catch (err) {
      profileError.value = err?.message || 'Unable to save your profile.'
    }
  }

  const checkAdmin = async () => {
    if (!user.value) {
      isAdmin.value = false
      return false
    }

    try {
      const token = await user.value.getIdTokenResult()
      if (token.claims?.admin === true) {
        isAdmin.value = true
        return true
      }
    } catch {
      // Fall back to the admins collection below.
    }

    try {
      isAdmin.value = await checkAdminAccess(user.value.uid)
    } catch {
      isAdmin.value = false
    }
    return isAdmin.value
  }

  const initAuth = () => {
    if (initialized.value) return readyPromise

    if (!isFirebaseConfigured || !auth) {
      initialized.value = true
      resolveReady()
      return readyPromise
    }

    onAuthStateChanged(auth, (currentUser) => {
      user.value = currentUser
      if (currentUser) {
        loadProfile(currentUser)
        checkAdmin()
      } else {
        profile.value = null
        isAdmin.value = false
      }
      initialized.value = true
      resolveReady()
    })

    return readyPromise
  }

  const assertConfigured = () => {
    if (!isFirebaseConfigured || !auth) {
      const err = new Error('Firebase is not configured.')
      err.code = 'app/not-configured'
      throw err
    }
  }

  const clearError = () => {
    error.value = ''
  }

  const login = async (email, password) => {
    error.value = ''
    loading.value = true
    try {
      assertConfigured()
      const credential = await signInWithEmailAndPassword(auth, email, password)
      user.value = credential.user
      await syncProfile(credential.user)
      await checkAdmin()
      return credential.user
    } catch (err) {
      error.value = resolveError(err.code)
      throw err
    } finally {
      loading.value = false
    }
  }

  const register = async ({ name, email, password }) => {
    error.value = ''
    loading.value = true
    try {
      assertConfigured()
      const credential = await createUserWithEmailAndPassword(auth, email, password)
      if (name) {
        await updateProfile(credential.user, { displayName: name })
        user.value = auth.currentUser
      } else {
        user.value = credential.user
      }
      sendEmailVerification(credential.user).catch(() => {})
      await syncProfile(user.value, { isNew: true })
      await checkAdmin()
      return credential.user
    } catch (err) {
      error.value = resolveError(err.code)
      throw err
    } finally {
      loading.value = false
    }
  }

  const loginWithGoogle = async () => {
    error.value = ''
    loading.value = true
    try {
      assertConfigured()
      const credential = await signInWithPopup(auth, googleProvider)
      user.value = credential.user
      await syncProfile(credential.user)
      await checkAdmin()
      return credential.user
    } catch (err) {
      error.value = resolveError(err.code)
      throw err
    } finally {
      loading.value = false
    }
  }

  const refreshProfile = async () => {
    if (user.value) await loadProfile(user.value)
  }

  const logout = async () => {
    error.value = ''
    if (!auth) {
      user.value = null
      profile.value = null
      isAdmin.value = false
      return
    }
    await signOut(auth)
    user.value = null
    profile.value = null
    isAdmin.value = false
    profileError.value = ''
  }

  return {
    user,
    profile,
    isAdmin,
    loading,
    initialized,
    error,
    profileError,
    refreshProfile,
    checkAdmin,
    isAuthenticated,
    displayName,
    initials,
    initAuth,
    login,
    register,
    loginWithGoogle,
    logout,
    clearError,
  }
})
