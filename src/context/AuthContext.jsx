import { createContext, useContext, useEffect, useState } from "react"
import { onAuthStateChanged } from "firebase/auth"
import { doc, getDoc } from "firebase/firestore"
import { auth, db } from "../firebase/config"

const AuthContext = createContext()

export const AuthProvider = ( { children } ) => {
  const [user, setUser] = useState(null)
  const [rol, setRol] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect( () => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const snap = await getDoc( doc(db, "usuarios", firebaseUser.uid) )
        setUser(firebaseUser)
        setRol(snap.exists() ? snap.data().Rol : null)
      } else {
        setUser(null)
        setRol(null)
      }
      setLoading(false)
    } )

    return () => unsubscribe()
  }, [])

  return (
    <AuthContext.Provider value={ { user, rol, loading } } >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)