export type ProblemErrors = Record<string, string[]>;

export interface ProblemDto {
  type: string;
  title: string;
  status: number;
  detail: string | null;
  instance: string;
  code: string;
  traceId: string;
  errors: ProblemErrors | null;
  verificationTicket?: string;
  ticketExpiresAt?: string;
  [key: string]: unknown;
}

export type QueryParams = Record<string, string | number | boolean | undefined>;

export interface RequestOptions {
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

