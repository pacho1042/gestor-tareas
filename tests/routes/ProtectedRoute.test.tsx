import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { useAuth } from '../../src/hooks/useAuth'
import ProtectedRoute from '../../src/routes/ProtectedRoute'

vi.mock('../../src/hooks/useAuth', () => ({ useAuth: vi.fn() }))
const mockedUseAuth = vi.mocked(useAuth)

function renderRoute() {
  render(
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route path="/login" element={<p>Pantalla login</p>} />
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<p>Zona privada</p>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )
}

describe('ProtectedRoute', () => {
  it('muestra "Cargando" mientras se verifica la sesión', () => {
    mockedUseAuth.mockReturnValue({ user: null, loading: true } as ReturnType<typeof useAuth>)
    renderRoute()
    expect(screen.getByText(/cargando/i)).toBeInTheDocument()
  })

  it('redirige a /login si no hay usuario', () => {
    mockedUseAuth.mockReturnValue({ user: null, loading: false } as ReturnType<typeof useAuth>)
    renderRoute()
    expect(screen.getByText('Pantalla login')).toBeInTheDocument()
    expect(screen.queryByText('Zona privada')).not.toBeInTheDocument()
  })

  it('muestra el contenido privado si hay usuario', () => {
    mockedUseAuth.mockReturnValue({
      user: { uid: 'u1' },
      loading: false,
    } as ReturnType<typeof useAuth>)
    renderRoute()
    expect(screen.getByText('Zona privada')).toBeInTheDocument()
  })
})