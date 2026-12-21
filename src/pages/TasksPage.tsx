import { useState } from 'react'
import TodoForm from '../components/TodoForm'
import TodoList from '../components/TodoList'
import { filterTasks, getTaskStats, type TaskFilter } from '../features/tasks/taskStats'
import { useAuth } from '../hooks/useAuth'
import { useTasks } from '../hooks/useTasks'
import { sendTasksSummary } from '../services/emailService'

/** Pantalla principal (privada): crear, ver, filtrar, editar y eliminar tareas. */
export default function TasksPage() {
  const { user, logout } = useAuth()
    // El hook ya me da las tareas del usuario y las acciones del CRUD.
  const { tasks, loading, error, addTask, editTask, toggleTask, removeTask } = useTasks(user?.uid)
  
    // Estado del botón "Enviar resumen por email".
  const [sending, setSending] = useState(false)
  const [emailMsg, setEmailMsg] = useState<string | null>(null)

  const stats = getTaskStats(tasks)  // total, completadas y pendientes

   // Filtro activo de la tabla (empieza mostrando todas).
  const [filter, setFilter] = useState<TaskFilter>('all')

  // Si pulso el filtro que ya estaba activo, vuelve a 'all' (muestra todas).
  const toggleFilter = (target: Exclude<TaskFilter, 'all'>) =>
  setFilter((current) => (current === target ? 'all' : target))


    // Las tareas que realmente se dibujan en la tabla.
  const visibleTasks = filterTasks(tasks, filter)

  const handleSendSummary = async () => {
    if (!user) return
    setSending(true)
    setEmailMsg(null)
    try {
      await sendTasksSummary(user)
      setEmailMsg('Resumen enviado a tu correo.')
    } catch {
      setEmailMsg('No se pudo enviar el resumen. Intenta de nuevo.')
    } finally {
      setSending(false)
    }
  }

  return (
  <main className="app-shell">
    <header className="app-header panel">
      <h1>GestorTareas</h1>
      <div className="user-box">
        <span className="user-email">{user?.email}</span>
        <button className="btn btn-small" onClick={logout}>Cerrar sesión</button>
      </div>
    </header>

    <div className="tasks-layout">
      <section className="panel">
        <h2>Nueva tarea</h2>
        <TodoForm onSubmit={addTask} />
      </section>

      <section className="panel">
        <h2>Mis tareas</h2>
        {/* "Total" es solo informativo; Completadas y Pendientes son botones filtro */}
        <div className="stats">
          <span className="stat">Total: {stats.total}</span>
            <button
              type="button"
              className={`stat stat-button${filter === 'completed' ? ' active' : ''}`}
              aria-pressed={filter === 'completed'}
              onClick={() => toggleFilter('completed')}
            >
              Completadas: {stats.completed}
            </button>
            <button
              type="button"
              className={`stat stat-button${filter === 'pending' ? ' active' : ''}`}
              aria-pressed={filter === 'pending'}
              onClick={() => toggleFilter('pending')}
            >
              Pendientes: {stats.pending}
            </button>
        </div>

        {error && <p role="alert" className="error">{error}</p>}
          {loading ? (
            <p className="subtitle">Cargando tareas...</p>
          ) : tasks.length > 0 && visibleTasks.length === 0 ? (
            <p className="subtitle">
              No hay tareas {filter === 'completed' ? 'completadas' : 'pendientes'}.
            </p>
          ) : (
            <TodoList tasks={visibleTasks} onToggle={toggleTask} onDelete={removeTask} onEdit={editTask} />
          )}

        <div className="email-box">
          <button className="btn btn-primary" onClick={handleSendSummary} disabled={sending}>
            {sending ? 'Enviando...' : 'Enviar resumen por email'}
          </button>
          {emailMsg && <p className="message">{emailMsg}</p>}
        </div>
      </section>
    </div>
  </main>
)
}