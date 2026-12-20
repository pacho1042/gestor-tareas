import type { User } from 'firebase/auth'

/**
 * Pide al servidor que envíe el resumen de tareas por correo.
 * Mando el token del usuario para que el servidor sepa QUIÉN es
 * (así nadie puede pedir el resumen de otra persona).
 */
export async function sendTasksSummary(user: User): Promise<void> {
  const token = await user.getIdToken()
  const res = await fetch('/api/send-summary', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  })

   // res.ok es false si el servidor respondió con error (401, 500, etc.)
  if (!res.ok) throw new Error('No se pudo enviar el resumen')
}