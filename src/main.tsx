import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider, QueryCache, MutationCache } from '@tanstack/react-query'
import toast, { Toaster } from 'react-hot-toast'
import { ApiError } from './api/apiError'
import { BACKEND_HEALTH_QUERY_KEY } from './hooks/queries/useBackendHealth'
import type { BackendHealthResult } from './types/health.types'
import './index.css'
import App from './App.tsx'

const isBackendUnavailableError = (error: unknown): boolean =>
  error instanceof ApiError &&
  (error.status === 0 ||
    error.status === 502 ||
    error.status === 503 ||
    error.status === 504)

const isConnectionOrAuthIgnoreError = (error: unknown): boolean =>
  isBackendUnavailableError(error) || (error instanceof ApiError && error.status === 401)

const markBackendUnavailable = () => {
  queryClient.setQueryData<BackendHealthResult>(BACKEND_HEALTH_QUERY_KEY, {
    status: 'unavailable',
  })
}

const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      if (isBackendUnavailableError(error)) {
        markBackendUnavailable()
        return
      }
      if (query.meta?.hideErrorToast) return
      if (isConnectionOrAuthIgnoreError(error)) return
      const errorMessage = query.meta?.errorMessage as string | undefined
      toast.error(errorMessage || `Wystąpił błąd: ${error.message}`)
    },
  }),
  mutationCache: new MutationCache({
    onError: (error, _variables, _context, mutation) => {
      if (isBackendUnavailableError(error)) {
        markBackendUnavailable()
        return
      }
      if (mutation.meta?.hideErrorToast) return
      const errorMessage = mutation.meta?.errorMessage as string | undefined
      toast.error(errorMessage || `Błąd operacji: ${error.message}`)
    },
    onSuccess: (_data, _variables, _context, mutation) => {
      const successMessage = mutation.meta?.successMessage as string | undefined
      if (successMessage) toast.success(successMessage)
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => {
        if (isConnectionOrAuthIgnoreError(error)) return false
        return failureCount < 1
      },
    },
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Toaster position="top-right" />
      <App />
    </QueryClientProvider>
  </StrictMode>,
)

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    void navigator.serviceWorker.register('/sw.js')
  })
}
