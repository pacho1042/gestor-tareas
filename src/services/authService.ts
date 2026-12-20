// Funciones para la comunucacion directa con Firebase Auth.
// Las separé de los componentes para que la pantalla no dependa de Firebase.
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth'
import { auth, googleProvider } from './firebase'

/**
 * Avisa cada vez que el usuario entra o sale.
 * Devuelve una función para dejar de escuchar (se usa al desmontar el componente).
 */
export const subscribeToAuth = (callback: (user: User | null) => void) =>
  onAuthStateChanged(auth, callback)

/** Crea una cuenta nueva con correo y contraseña. */
export const registerWithEmail = async (email: string, password: string) => {
  await createUserWithEmailAndPassword(auth, email, password)
}

/** Inicia sesión con correo y contraseña. */
export const loginWithEmail = async (email: string, password: string) => {
  await signInWithEmailAndPassword(auth, email, password)
}

/** Abre la ventana emergente de Google para iniciar sesión. */
export const loginWithGoogle = async () => {
  await signInWithPopup(auth, googleProvider)
}
/** Cierra la sesión actual. */
export const logoutUser = () => signOut(auth)