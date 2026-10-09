import type { ProblemDto, ProblemErrors } from '../types/api.types';

interface ApiErrorInit {
  code?: string;
  errors?: ProblemErrors | null;
  traceId?: string;
  problem?: Partial<ProblemDto>;
}

export class ApiError extends Error {
  status: number;
  code?: string;
  errors?: ProblemErrors | null;
  traceId?: string;
  problem?: Partial<ProblemDto>;

  constructor(status: number, message: string, init: ApiErrorInit = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = init.code ?? init.problem?.code;
    this.errors = init.errors ?? init.problem?.errors;
    this.traceId = init.traceId ?? init.problem?.traceId;
    this.problem = init.problem;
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

