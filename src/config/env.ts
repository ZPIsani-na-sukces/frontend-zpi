export const env = {
  USE_MOCKS: import.meta.env.VITE_USE_MOCKS === 'true',
  API_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1',
};
