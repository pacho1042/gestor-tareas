import type { Task } from '../../types/task'

// 'all' = todas, 'completed' = solo hechas, 'pending' = solo por hacer.
export type TaskFilter = 'all' | 'completed' | 'pending'

/** Cuenta cuántas tareas hay en total, completadas y pendientes. */
export function getTaskStats(tasks: Pick<Task, 'completed'>[]) {
  const completed = tasks.filter((t) => t.completed).length
  return { total: tasks.length, completed, pending: tasks.length - completed }
}

/**
 * Devuelve las tareas según el filtro elegido.
 * Es una función "pura" (no usa Firebase ni React), por eso es fácil de probar.
 */
export function filterTasks<T extends Pick<Task, 'completed'>>(
  tasks: T[],
  filter: TaskFilter,
): T[] {
  if (filter === 'completed') return tasks.filter((t) => t.completed)
  if (filter === 'pending') return tasks.filter((t) => !t.completed)
  return tasks
}