import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TodoList from '../../src/components/TodoList'
import type { Task } from '../../src/types/task'

const tasks: Task[] = [
  { id: '1', userId: 'u1', title: 'Estudiar', description: 'Vitest', completed: false },
  { id: '2', userId: 'u1', title: 'Cocinar', description: '', completed: true },
]

const renderList = (overrides = {}) => {
  const props = {
    tasks,
    onToggle: vi.fn(),
    onDelete: vi.fn(),
    onEdit: vi.fn(),
    ...overrides,
  }
  render(<TodoList {...props} />)
  return props
}

describe('TodoList', () => {
  it('muestra un mensaje si no hay tareas', () => {
    renderList({ tasks: [] })
    expect(screen.getByText(/no tienes tareas/i)).toBeInTheDocument()
  })

  it('muestra las tareas en la tabla', () => {
    renderList()
    expect(screen.getByText('Estudiar')).toBeInTheDocument()
    expect(screen.getByText('Cocinar')).toBeInTheDocument()
  })

  it('refleja el estado completed en los checkboxes', () => {
    renderList()
    const checkboxes = screen.getAllByRole('checkbox')
    expect(checkboxes[0]).not.toBeChecked()
    expect(checkboxes[1]).toBeChecked()
  })

  it('llama a onToggle al marcar el checkbox', async () => {
    const { onToggle } = renderList()
    await userEvent.click(screen.getAllByRole('checkbox')[0])
    expect(onToggle).toHaveBeenCalledWith(tasks[0])
  })

  it('llama a onDelete con el id de la tarea', async () => {
    const { onDelete } = renderList()
    await userEvent.click(screen.getAllByRole('button', { name: /eliminar/i })[0])
    expect(onDelete).toHaveBeenCalledWith('1')
  })

  it('muestra el formulario de edición al pulsar Editar', async () => {
    renderList()
    await userEvent.click(screen.getAllByRole('button', { name: /editar/i })[0])
    expect(screen.getByRole('button', { name: /guardar cambios/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/título/i)).toHaveValue('Estudiar')
  })

  it('llama a onEdit con los nuevos valores', async () => {
    const { onEdit } = renderList()
    await userEvent.click(screen.getAllByRole('button', { name: /editar/i })[0])

    const title = screen.getByLabelText(/título/i)
    await userEvent.clear(title)
    await userEvent.type(title, 'Estudiar mucho')
    await userEvent.click(screen.getByRole('button', { name: /guardar cambios/i }))

    expect(onEdit).toHaveBeenCalledWith('1', { title: 'Estudiar mucho', description: 'Vitest' })
  })
})