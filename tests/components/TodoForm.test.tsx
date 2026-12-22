import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TodoForm from '../../src/components/TodoForm'

describe('TodoForm', () => {
  it('envía título y descripción', async () => {
    const onSubmit = vi.fn()
    render(<TodoForm onSubmit={onSubmit} />)

    await userEvent.type(screen.getByLabelText(/título/i), 'Estudiar')
    await userEvent.type(screen.getByLabelText(/descripción/i), 'Vitest')
    await userEvent.click(screen.getByRole('button', { name: /agregar/i }))

    expect(onSubmit).toHaveBeenCalledWith({ title: 'Estudiar', description: 'Vitest' })
  })

  it('no envía y muestra error si el título está vacío', async () => {
    const onSubmit = vi.fn()
    render(<TodoForm onSubmit={onSubmit} />)

    await userEvent.click(screen.getByRole('button', { name: /agregar/i }))

    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByRole('alert')).toHaveTextContent(/título es obligatorio/i)
  })

  it('limpia los campos después de enviar', async () => {
    render(<TodoForm onSubmit={vi.fn()} />)

    await userEvent.type(screen.getByLabelText(/título/i), 'Estudiar')
    await userEvent.click(screen.getByRole('button', { name: /agregar/i }))

    await waitFor(() => expect(screen.getByLabelText(/título/i)).toHaveValue(''))
  })

  it('bloquea el botón y muestra "Guardando..." mientras guarda', async () => {
  let resolveSubmit: () => void = () => {}
  const onSubmit = vi.fn(
    () => new Promise<void>((resolve) => { resolveSubmit = resolve }),
  )
  render(<TodoForm onSubmit={onSubmit} />)

  await userEvent.type(screen.getByLabelText(/título/i), 'Estudiar')
  await userEvent.click(screen.getByRole('button', { name: /agregar/i }))

  const button = screen.getByRole('button', { name: /guardando/i })
  expect(button).toBeDisabled()

  await userEvent.click(button) // segundo clic: no debe enviar de nuevo
  expect(onSubmit).toHaveBeenCalledTimes(1)

  resolveSubmit()
  expect(await screen.findByRole('button', { name: /agregar/i })).toBeEnabled()
})

})