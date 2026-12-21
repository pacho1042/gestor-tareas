import { useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router-dom'
import type { FirebaseError } from 'firebase/app'
import { useAuth } from '../hooks/useAuth'
import { authErrorMessage } from '../utils/authErrors'
import GoogleIcon from '../components/GoogleIcon'

/** Pantalla para iniciar sesión (correo/contraseña o Google). */
export default function LoginPage() {
  const { user, login, loginWithGoogle } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

// Si ya hay sesión iniciada, no tiene sentido ver el login: voy a las tareas.
  if (user) return <Navigate to="/" replace />

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await login(email, password)
       // No hace falta redirigir aquí: al cambiar "user", el if de arriba lo hace.
    } catch (err) {
      // Traduzco el código de Firebase a un mensaje entendible.
      setError(authErrorMessage((err as FirebaseError).code))
    } finally {
      setLoading(false)
    }
  }

  const handleGoogle = async () => {
    setError(null)
    try {
      await loginWithGoogle()
    } catch (err) {
      setError(authErrorMessage((err as FirebaseError).code))
    }
  }

  return (
    <main className="auth-page">
    <div className="auth-card">
      <div className="auth-icon" aria-hidden="true">🔒</div>
      <h1>GestorTareas</h1>
      <p className="subtitle">Inicia sesión para continuar</p>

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
        {error && <p role="alert" className="error">{error}</p>}
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>

      <div className="divider"><span>o</span></div>
      <button type="button" className="btn btn-google" onClick={handleGoogle}>
        <GoogleIcon />
        Continuar con Google
      </button>

      <p className="auth-footer">
        ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
      </p>
    </div>
    </main>
  )
}