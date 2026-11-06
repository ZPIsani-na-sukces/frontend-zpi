import { loadEnv } from 'vite'

const fileEnv = loadEnv('', process.cwd(), '')

const read = (key: string, fallback?: string): string => {
  const value = process.env[key] ?? fileEnv[key] ?? fallback
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`)
  }
  return value
}

export const e2eEnv = {
  baseUrl: read('E2E_BASE_URL', 'http://localhost:5180'),
  apiUrl: read('VITE_API_URL'),
  user: {
    identifier: read('E2E_USER_IDENTIFIER'),
    password: read('E2E_USER_PASSWORD'),
  },
} as const
