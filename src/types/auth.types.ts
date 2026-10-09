export interface AccountDto {
  id: string;
  email?: string;
  phoneNumber?: string;
  firstName?: string;
  lastName?: string;
  status: string;
  createdAt: string;
}

export interface SessionDto {
  accessToken: string;
  accessTokenExpiresAt: string;
  refreshToken?: string;
  refreshTokenExpiresAt: string;
  user: AccountDto;
}

export interface LoginFormValues {
  identifier: string;
  password: string;
}

export interface RegisterFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
}

export interface RegistrationDto {
  userId: string;
  status: string;
  verificationTicket?: string;
  ticketExpiresAt?: string;
}

export interface ForgotPasswordFormValues {
  email: string;
}

