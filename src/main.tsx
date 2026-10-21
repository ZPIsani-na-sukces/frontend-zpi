import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider, QueryCache, MutationCache } from '@tanstack/react-query'
import toast, { Toaster } from 'react-hot-toast'
import { ApiError } from './api/apiError'
import './index.css'
import App from './App.tsx'

const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      if (query.meta?.hideErrorToast) return;
      if (error instanceof ApiError && error.status === 401) return;
      const errorMessage = query.meta?.errorMessage as string | undefined;
      toast.error(errorMessage || `Wystąpił błąd: ${error.message}`)
    },
  }),
  mutationCache: new MutationCache({
    onError: (error, _variables, _context, mutation) => {
      if (mutation.meta?.hideErrorToast) return;
      const errorMessage = mutation.meta?.errorMessage as string | undefined;
      toast.error(errorMessage || `Błąd operacji: ${error.message}`)
    },
    onSuccess: (_data, _variables, _context, mutation) => {
      if (mutation.meta?.hideSuccessToast) return;
      const successMessage = mutation.meta?.successMessage as string | undefined;
      toast.success(successMessage || 'Operacja zakończona sukcesem')
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => {
        if (error instanceof ApiError && error.status === 401) return false;
        return failureCount < 1;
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
