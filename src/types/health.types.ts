export type BackendHealthStatus = 'healthy' | 'unavailable';

export interface BackendHealthResult {
  status: BackendHealthStatus;
}


