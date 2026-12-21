import { useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router-dom'
import type { FirebaseError } from 'firebase/app'
import { useAuth } from '../hooks/useAuth'
import { authErrorMessage } from '../utils/authErrors'
import GoogleIcon from '../components/GoogleIcon'

/** Pantalla para crear una cuenta nueva. Es casi igual al login, pero pide confirmar la contraseña. */
export default function RegisterPage() {
  const { user, register, loginWithGoogle } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

   // Si ya tiene sesión, lo mando a las tareas.
  if (user) return <Navigate to="/" replace />

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    // Validación propia: las dos contraseñas deben coincidir.
    if (password !== confirm) {
      setError('Las contraseñas no coinciden.')
      return
    }
    setLoading(true)
    try {
      await register(email, password) // al registrarse, Firebase inicia sesión solo
    } catch (err) {
      setError(authErrorMessage((err as FirebaseError).code))
    } finally {
      setLoading(false)
    }
  }

  const handleGoogle = async () => {
    setError(null)
    try {
      await loginWithGoogle() // con Google, registrarse e iniciar sesión es lo mismo
    } catch (err) {
      setError(authErrorMessage((err as FirebaseError).code))
    }
  }

  return (
  <main className="auth-page">
    <div className="auth-card">
      <div className="auth-icon" aria-hidden="true">📝</div>
      <h1>GestorTareas</h1>
      <p className="subtitle">Crea tu cuenta para empezar</p>

      <form className="form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="email">Correo</label>
          <input
            id="email"
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="confirm">Confirmar contraseña</label>
          <input
            id="confirm"
            type="password"
            placeholder="Repite la contraseña"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />
        </div>
        {error && <p role="alert" className="error">{error}</p>}
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Creando cuenta...' : 'Registrarme'}
        </button>
      </form>

      <div className="divider"><span>o</span></div>
      <button type="button" className="btn btn-google" onClick={handleGoogle}>
        <GoogleIcon />
        Registrarme con Google
      </button>

      <p className="auth-footer">
        ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
      </p>
    </div>
  </main>
  )
}