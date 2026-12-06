import { collection, deleteDoc, doc, onSnapshot, query, serverTimestamp, setDoc, where } from 'firebase/firestore'
import { useEffect, useState } from 'react'
import { db } from '../firebase.js'

// Firestore collection: favorites
// Document id = `${userId}_${watchId}`, fields: userId, watchId, createdAt
export function useFavorites(uid) {
  const [ids, setIds] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    // Shudhu nijer favorites: where('userId', '==', uid) (rules o eta check kore)
    const q = query(collection(db, 'favorites'), where('userId', '==', uid))
    return onSnapshot(
      q,
      (snapshot) => {
        setIds(snapshot.docs.map((d) => d.data().watchId))
        setLoading(false)
      },
      () => {
        setError('Could not load favourites. Check your Firestore database and rules.')
        setLoading(false)
      },
    )
  }, [uid])

  const toggleFavorite = async (watchId) => {
    setError('')
    const ref = doc(db, 'favorites', `${uid}_${watchId}`)
    try {
      if (ids.includes(watchId)) await deleteDoc(ref)
      else await setDoc(ref, { userId: uid, watchId, createdAt: serverTimestamp() })
    } catch {
      setError('Could not update favourites. Check your Firestore rules.')
    }
  }

  return { favoriteIds: ids, loading, error, toggleFavorite }
}
