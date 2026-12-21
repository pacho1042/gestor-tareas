// Este código corre en el SERVIDOR (Vercel), nunca en el navegador.
// Por eso aquí sí puedo usar las claves secretas de AWS y de Firebase Admin.
import type { VercelRequest, VercelResponse } from '@vercel/node'
import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses'
import { cert, getApps, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'
import { getFirestore } from 'firebase-admin/firestore'


// Inicio Firebase Admin solo si no estaba iniciado ya
// (Vercel puede reutilizar la función y daría error iniciarlo dos veces).
if (!getApps().length) {
  initializeApp({
    credential: cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    }),
  })
}

const ses = new SESClient({
  region: process.env.SES_REGION,
  credentials: {
    accessKeyId: process.env.SES_ACCESS_KEY_ID!,
    secretAccessKey: process.env.SES_SECRET_ACCESS_KEY!,
  },
})

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' })

  try {
     // 1. Saco el token del encabezado "Authorization: Bearer <token>".
    const token = req.headers.authorization?.replace('Bearer ', '')
    if (!token) return res.status(401).json({ error: 'No autenticado' })

      // 2. Firebase verifica que el token sea válido y me dice quién es el usuario.
    const decoded = await getAuth().verifyIdToken(token)
    if (!decoded.email) return res.status(400).json({ error: 'El usuario no tiene email' })

    // 3. Leo las tareas de ESE usuario directamente desde Firestore  
    const snap = await getFirestore().collection('tasks').where('userId', '==', decoded.uid).get()
    const tasks = snap.docs.map((d) => d.data() as { title: string; completed: boolean })
    const done = tasks.filter((t) => t.completed)
    const pending = tasks.filter((t) => !t.completed)

     // 4. Armo el texto del correo.
    const body = [
      `Resumen de tus tareas (${tasks.length} en total)`,
      `Completadas: ${done.length}`,
      ...done.map((t) => `  ✔ ${t.title}`),
      `Pendientes: ${pending.length}`,
      ...pending.map((t) => `  ○ ${t.title}`),
    ].join('\n')

    // 5. Lo envío con AWS SES al correo del propio usuario.
    //    Mientras SES esté en "sandbox", remitente y destinatario deben estar verificados.
    await ses.send(
      new SendEmailCommand({
        Source: process.env.SES_FROM_EMAIL!,
        Destination: { ToAddresses: [decoded.email] },
        Message: {
          Subject: { Data: 'Resumen de tus tareas' },
          Body: { Text: { Data: body } },
        },
      }),
    )
    return res.status(200).json({ ok: true })
  } catch (err) {
      // El detalle del error solo se ve en los logs del servidor, no se envía al navegador.
    console.error(err)
    return res.status(500).json({ error: 'No se pudo enviar el email' })
  }
}