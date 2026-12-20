import { useContext } from 'react'
import { AuthContext } from '../features/auth/authContext'

/**
 * Atajo para leer los datos de autenticación en cualquier componente:
 *   const { user, login, logout } = useAuth()
 */
export function useAuth() {
  const ctx = useContext(AuthContext)
  // Si ctx es null, significa que olvidé envolver la app con AuthProvider.
  // se lanza un error claro para darme cuenta pronto
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}