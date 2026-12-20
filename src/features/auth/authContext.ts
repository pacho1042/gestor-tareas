import { createContext } from 'react'
import type { User } from 'firebase/auth'

export interface AuthContextValue {
  user: User | null // null = nadie ha iniciado sesión
  loading: boolean // true mientras Firebase revisa si hay sesión guardada
  register: (email: string, password: string) => Promise<void>
  login: (email: string, password: string) => Promise<void>
  loginWithGoogle: () => Promise<void>
  logout: () => Promise<void>
}
// Empieza en null; el AuthProvider es quien la llena.
export const AuthContext = createContext<AuthContextValue | null>(null)