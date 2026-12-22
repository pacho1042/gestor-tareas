import '@testing-library/jest-dom/vitest'
import { vi } from 'vitest'

vi.mock('../src/services/firebase', () => ({
  auth: {},
  db: {},
  googleProvider: {},
}))