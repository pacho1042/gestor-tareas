import { useState } from 'react'
import type { Task } from '../types/task'
import TodoForm, { type TodoFormValues } from './TodoForm'

interface Props {
  tasks: Task[]
  onToggle: (task: Task) => void // marcar / desmarcar como completada
  onDelete: (id: string) => void 
  onEdit: (id: string, values: TodoFormValues) => void | Promise<void>
}

/**
 * Tabla con las tareas. No sabe nada de Firebase: recibe todo por props,
 * por eso es fácil de probar y de reutilizar.
 */
export default function TodoList({ tasks, onToggle, onDelete, onEdit }: Props) {
   // Guarda el id de la tarea que se está editando (null = ninguna).
  const [editingId, setEditingId] = useState<string | null>(null)

  if (tasks.length === 0) {
    return <p className="subtitle">No tienes tareas todavía.</p>
  }

  return (
    <div className="table-wrapper">
      <table className="tasks-table">
        <thead>
          <tr>
            <th>Completada</th>
            <th>Título</th>
            <th>Descripción</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) =>
            editingId === task.id ? (
              <tr key={task.id}>
                <td colSpan={4} className="edit-cell">
                  <TodoForm
                    initialValues={{ title: task.title, description: task.description }}
                    submitLabel="Guardar cambios"
                    onCancel={() => setEditingId(null)}
                    onSubmit={async (values) => {
                      await onEdit(task.id, values)
                      setEditingId(null)
                    }}
                  />
                </td>
              </tr>
            ) : (
              <tr key={task.id} className={task.completed ? 'completed' : ''}>
                <td data-label="Completada">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task)}
                    aria-label={`Marcar "${task.title}" como completada`}
                  />
                </td>
                <td data-label="Título" className="cell-text">{task.title}</td>
                <td data-label="Descripción" className="cell-text">{task.description}</td>
                <td data-label="Acciones">
                  <div className="row-actions">
                    <button className="btn btn-small" onClick={() => setEditingId(task.id)}>
                      Editar
                    </button>
                    <button className="btn btn-small btn-danger" onClick={() => onDelete(task.id)}>
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ),
          )}
        </tbody>
      </table>
    </div>
  )
}