import type { User } from 'firebase/auth'
import { sendTasksSummary } from '../../src/services/emailService'

const fakeUser = {
  getIdToken: vi.fn().mockResolvedValue('token-123'),
} as unknown as User

describe('sendTasksSummary', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('llama a la API con el token del usuario', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)

    await sendTasksSummary(fakeUser)

    expect(fetchMock).toHaveBeenCalledWith('/api/send-summary', {
      method: 'POST',
      headers: { Authorization: 'Bearer token-123' },
    })
  })

  it('lanza un error si la API responde con fallo', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }))

    await expect(sendTasksSummary(fakeUser)).rejects.toThrow('No se pudo enviar el resumen')
  })
})