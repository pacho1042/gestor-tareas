import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'


/**
 * "protector" de las rutas privadas.
 *  - Cargando  -> muestra un aviso (aún no sé si hay sesión).
 *  - Con user  -> deja ver la página (Outlet es donde se dibuja la ruta hija).
 *  - Sin user  -> redirige a /login. Así nadie ve tareas sin iniciar sesión.
 */
export default function ProtectedRoute() {
  const { user, loading } = useAuth()
  if (loading) return <p>Cargando...</p>
  return user ? <Outlet /> : <Navigate to="/login" replace />
}