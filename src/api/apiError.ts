import type { ProblemDto, ProblemErrors } from '../types/api.types';

interface ApiErrorInit {
  code?: string;
  errors?: ProblemErrors | null;
  traceId?: string;
  problem?: Partial<ProblemDto>;
  verificationTicket?: string;
  ticketExpiresAt?: string;
}

export class ApiError extends Error {
  readonly status: number;
  readonly code?: string;
  readonly errors?: ProblemErrors | null;
  readonly traceId?: string;
  readonly problem?: Partial<ProblemDto>;
  readonly verificationTicket?: string;
  readonly ticketExpiresAt?: string;

  constructor(status: number, message: string, init: ApiErrorInit = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = init.code ?? init.problem?.code;
    this.errors = init.errors ?? init.problem?.errors;
    this.traceId = init.traceId ?? init.problem?.traceId;
    this.problem = init.problem;
    this.verificationTicket = init.verificationTicket ?? init.problem?.verificationTicket;
    this.ticketExpiresAt = init.ticketExpiresAt ?? init.problem?.ticketExpiresAt;
  }
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const readProblem = async (response: Response): Promise<Partial<ProblemDto> | undefined> => {
  try {
    const payload: unknown = await response.json();
    return isRecord(payload) ? (payload as Partial<ProblemDto>) : undefined;
  } catch {
    return undefined;
  }
};

export const createApiError = async (
  response: Response,
  method: string,
  path: string,
): Promise<ApiError> => {
  const problem = await readProblem(response);
  const message = problem?.detail || problem?.title || `${method} ${path} failed`;
  return new ApiError(response.status, message, { problem });
};

