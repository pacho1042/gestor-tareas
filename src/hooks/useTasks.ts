import { useEffect, useState } from 'react'
import {
  createTask,
  deleteTask,
  subscribeToTasks,
  updateTask,
} from '../services/tasksService'
import type { Task, TaskInput } from '../types/task'

/**
 * Hook que le entrega a la página las tareas ya listas para usar,
 * junto con los estados de carga y error y las acciones del CRUD.
 */
export function useTasks(userId: string | undefined) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!userId) return
    // todavía no hay usuario, no hago nada
    // Me suscribo a las tareas del usuario; el return cancela la suscripción.
    return subscribeToTasks(
      userId,
      (data) => {
        setTasks(data)
        setLoading(false)
      },
      () => {
        setError('No se pudieron cargar las tareas.')
        setLoading(false)
      },
    )
  }, [userId])

  const run = async (action: () => Promise<unknown>) => {
    setError(null)
    try {
      await action()
    } catch {
      setError('Ocurrió un error. Intenta de nuevo.')
    }
  }

  return {
    tasks,
    loading,
    error,
    addTask: (values: TaskInput) =>
      run(() => createTask(userId!, values.title, values.description)),
    editTask: (id: string, values: TaskInput) => run(() => updateTask(id, values)),
    toggleTask: (task: Task) => run(() => updateTask(task.id, { completed: !task.completed })),
    removeTask: (id: string) => run(() => deleteTask(id)),
  }
}