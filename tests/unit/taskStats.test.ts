import { filterTasks, getTaskStats } from '../../src/features/tasks/taskStats'

describe('getTaskStats', () => {
  it('cuenta total, completadas y pendientes', () => {
    const stats = getTaskStats([{ completed: true }, { completed: false }, { completed: false }])
    expect(stats).toEqual({ total: 3, completed: 1, pending: 2 })
  })

  it('devuelve ceros si no hay tareas', () => {
    expect(getTaskStats([])).toEqual({ total: 0, completed: 0, pending: 0 })
  })
})

describe('filterTasks', () => {
  const tasks = [
    { id: '1', completed: true },
    { id: '2', completed: false },
    { id: '3', completed: false },
  ]

  it('devuelve todas con el filtro "all"', () => {
    expect(filterTasks(tasks, 'all')).toHaveLength(3)
  })

  it('devuelve solo las completadas', () => {
    expect(filterTasks(tasks, 'completed').map((t) => t.id)).toEqual(['1'])
  })

  it('devuelve solo las pendientes', () => {
    expect(filterTasks(tasks, 'pending').map((t) => t.id)).toEqual(['2', '3'])
  })
})