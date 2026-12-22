import { authErrorMessage } from '../../src/utils/authErrors'

describe('authErrorMessage', () => {
  it('traduce credenciales inválidas', () => {
    expect(authErrorMessage('auth/invalid-credential')).toBe('Correo o contraseña incorrectos.')
  })

  it('traduce correo ya registrado', () => {
    expect(authErrorMessage('auth/email-already-in-use')).toBe('Ese correo ya está registrado.')
  })

  it('traduce contraseña débil', () => {
    expect(authErrorMessage('auth/weak-password')).toMatch(/6 caracteres/)
  })

  it('devuelve un mensaje genérico para códigos desconocidos', () => {
    expect(authErrorMessage('auth/otro-error')).toMatch(/inesperado/i)
  })
})