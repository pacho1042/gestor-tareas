import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TasksPage from '../../src/pages/TasksPage'

const { tasks } = vi.hoisted(() => ({
  tasks: [
    { id: '1', userId: 'u1', title: 'Estudiar', description: '', completed: false },
    { id: '2', userId: 'u1', title: 'Cocinar', description: '', completed: true },
  ],
}))

vi.mock('../../src/hooks/useAuth', () => ({
  useAuth: () => ({ user: { uid: 'u1', email: 'a@b.com' }, logout: vi.fn() }),
}))

vi.mock('../../src/hooks/useTasks', () => ({
  useTasks: () => ({
    tasks,
    loading: false,
    error: null,
    addTask: vi.fn(),
    editTask: vi.fn(),
    toggleTask: vi.fn(),
    removeTask: vi.fn(),
  }),
}))

vi.mock('../../src/services/emailService', () => ({ sendTasksSummary: vi.fn() }))

describe('TasksPage - filtros', () => {
  it('muestra todas las tareas al inicio', () => {
    render(<TasksPage />)
    expect(screen.getByText('Estudiar')).toBeInTheDocument()
    expect(screen.getByText('Cocinar')).toBeInTheDocument()
  })

  it('filtra por completadas y vuelve a mostrar todas al hacer clic otra vez', async () => {
    render(<TasksPage />)
    const button = screen.getByRole('button', { name: /completadas/i })

    await userEvent.click(button)
    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('Cocinar')).toBeInTheDocument()
    expect(screen.queryByText('Estudiar')).not.toBeInTheDocument()

    await userEvent.click(button)
    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByText('Estudiar')).toBeInTheDocument()
    expect(screen.getByText('Cocinar')).toBeInTheDocument()
  })

  it('filtra por pendientes', async () => {
    render(<TasksPage />)

    await userEvent.click(screen.getByRole('button', { name: /pendientes/i }))

    expect(screen.getByText('Estudiar')).toBeInTheDocument()
    expect(screen.queryByText('Cocinar')).not.toBeInTheDocument()
  })
})