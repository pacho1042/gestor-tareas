// CRUD de tareas contra Firestore (Crear, Leer, Actualizar y Borrar).
import {
  addDoc, collection, deleteDoc, doc, onSnapshot, query, updateDoc, where,
} from 'firebase/firestore'
import { db } from './firebase'
import type { Task } from '../types/task'

// Referencia a la colección "tasks" (como una "tabla" de la base de datos).
const tasksRef = collection(db, 'tasks')


/**
 * LEER (en tiempo real).
 * where('userId', '==', userId) trae SOLO las tareas del usuario actual.
 * onSnapshot vuelve a llamar a onData cada vez que algo cambia en Firestore,
 * por eso la tabla se actualiza sola después de crear, editar o borrar.
 * Devuelve la función para dejar de escuchar.
 */
export function subscribeToTasks(
  userId: string,
  onData: (tasks: Task[]) => void,
  onError: (err: Error) => void,
) {
  const q = query(tasksRef, where('userId', '==', userId))
  return onSnapshot(
    q,
        // Convierto cada documento en un objeto Task, agregando su id.
    (snap) => onData(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Task, 'id'>) }))),
    onError,
  )
}

/** CREAR: una tarea nueva siempre empieza como no completada. */
export const createTask = (userId: string, title: string, description: string) =>
  addDoc(tasksRef, { userId, title, description, completed: false })

/**
 * ACTUALIZAR: sirve para editar título/descripción
 * y también para marcar como completada (solo manda { completed }).
 */
export const updateTask = (id: string, data: Partial<Pick<Task, 'title' | 'description' | 'completed'>>) =>
  updateDoc(doc(db, 'tasks', id), data)

/** BORRAR una tarea por su id. */
export const deleteTask = (id: string) => deleteDoc(doc(db, 'tasks', id))