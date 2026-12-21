// Vercel solo convierte en endpoints los archivos de la carpeta /api.
// Yo quise dejar la lógica en /functions, así que este archivo la reexporta.
// La extensión .js es necesaria porque el proyecto usa módulos ES.
export { default } from '../functions/send-summary.js'