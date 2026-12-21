import { AuthProvider } from './features/auth/AuthProvider'
import AppRouter from './routes/AppRouter'


/**
 * Componente raíz.
 * El AuthProvider va por fuera para que TODAS las páginas puedan saber
 * si hay un usuario con sesión iniciada. Dentro va el enrutador.
 */
export default function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  )
}