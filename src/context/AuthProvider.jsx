import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { useEffect, useState } from 'react'
import { auth, googleProvider } from '../firebase.js'
import { isAllowedEmail } from '../utils/email.js'
import { AuthContext } from './AuthContext.js'

// Firebase user theke shudhu dorkari data nei
const toUser = (u) =>
  u && {
    uid: u.uid,
    name: u.displayName,
    email: u.email,
    photo: u.photoURL,
    emailVerified: u.emailVerified,
  }

const domainError = () => Object.assign(new Error('Invalid email domain'), { code: 'app/invalid-domain' })

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(Boolean(auth))

  useEffect(() => {
    if (!auth) return
    // Page reload korleo login state mone thake
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(toUser(currentUser))
      setLoading(false)
    })
  }, [])

  // Domain rule: UI check + login er por abar check (Google login er jonno dorkar)
  const requireAllowedDomain = async (email) => {
    if (!isAllowedEmail(email)) {
      await signOut(auth)
      throw domainError()
    }
  }

  const register = async (name, email, password) => {
    if (!isAllowedEmail(email)) throw domainError()
    const result = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(result.user, { displayName: name })
    await sendEmailVerification(result.user)
    // updateProfile onAuthStateChanged trigger kore na, tai nijei update kori
    setUser(toUser(result.user))
  }

  const login = async (email, password) => {
    if (!isAllowedEmail(email)) throw domainError()
    await signInWithEmailAndPassword(auth, email, password)
  }

  const loginWithGoogle = async () => {
    const result = await signInWithPopup(auth, googleProvider)
    await requireAllowedDomain(result.user.email)
  }

  const resendVerification = () => sendEmailVerification(auth.currentUser)

  // Verify link e click korar por: user abar load kore token refresh kori,
  // noile Firestore rules ager (unverified) token dekhbe.
  const refreshUser = async () => {
    await auth.currentUser.reload()
    await auth.currentUser.getIdToken(true)
    setUser(toUser(auth.currentUser))
    return auth.currentUser.emailVerified
  }

  const logout = () => signOut(auth)

  const value = {
    user,
    loading,
    register,
    login,
    loginWithGoogle,
    resendVerification,
    refreshUser,
    logout,
  }

  return <AuthContext value={value}>{children}</AuthContext>
}
