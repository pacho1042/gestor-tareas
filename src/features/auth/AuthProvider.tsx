import { useEffect, useState, type ReactNode } from 'react'
import type { User } from 'firebase/auth'
import {
  loginWithEmail,
  loginWithGoogle,
  logoutUser,
  registerWithEmail,
  subscribeToAuth,
} from '../../services/authService'
import { AuthContext, type AuthContextValue } from './authContext'

/**
 * Llena el contexto con el usuario actual y las acciones de login.
   Todo lo que quede dentro de este componente puede usar useAuth().
 **/
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  // loading empieza en true porque al recargar la página Firebase tarda un
  // momento en saber si hay sesión. Sin esto,  mandaría al login por error.
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Me suscribo a los cambios de sesión. El return devuelve la función
    // que cancela la suscripción cuando el componente se desmonta.
    return subscribeToAuth((u) => {
      setUser(u)
      setLoading(false) //valida si ya hay usuario o no
    })
  }, [])

  const value: AuthContextValue = {
    user,
    loading,
    register: registerWithEmail,
    login: loginWithEmail,
    loginWithGoogle,
    logout: logoutUser,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}