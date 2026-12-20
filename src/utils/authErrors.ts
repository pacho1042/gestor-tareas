/**
 * Firebase devuelve códigos técnicos como "auth/invalid-credential".
 * Esta función los traduce a mensajes que el usuario sí entiende.
 */
export function authErrorMessage(code: string): string {
  const map: Record<string, string> = {
    'auth/invalid-credential': 'Correo o contraseña incorrectos.',
    'auth/email-already-in-use': 'Ese correo ya está registrado.',
    'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
    'auth/invalid-email': 'El correo no es válido.',
    'auth/popup-closed-by-user': 'Cerraste la ventana de Google antes de terminar.',
    'auth/too-many-requests': 'Demasiados intentos. Intenta más tarde.',
  }
    // Si el código no está en la lista, se presenta un mensaje genérico.
  return map[code] ?? 'Ocurrió un error inesperado. Intenta de nuevo.'
}