export interface AccountDto {
  userId: string;
  id?: string;
  role: 'senior' | 'caretaker';
  firstName: string;
  lastName: string;
  email: string | null;
  phoneNumber: string;
  phoneVerified: boolean;
  emailVerified: boolean;
  status: string;
  version: number;
}

export interface ChallengeDto {
  challengeId: string;
  channel: 'sms' | 'email';
  expiresAt: string;
  resendAfter: string;
}

export interface RegistrationDto {
  userId: string;
  status: string;
  verificationTicket: string;
  ticketExpiresAt: string;
  phoneChallenge: ChallengeDto;
}

export interface SessionDto {
  accessToken: string;
  accessTokenExpiresAt: string;
  refreshToken: string | null;
  refreshTokenExpiresAt: string;
  user: AccountDto;
}

export interface LoginFormValues {
  identifier: string;
  password: string;
}

export interface RegisterFormValues {
  role?: 'senior' | 'caretaker';
  firstName: string;
  lastName: string;
  email?: string;
  phoneNumber: string;
  password: string;
}

export interface ConfirmPhoneVerificationRequest {
  challengeId: string;
  code: string;
}

export interface StartPhoneVerificationRequest {
  verificationTicket: string;
}

export interface RequestPasswordResetRequest {
  channel: 'sms' | 'email';
  identifier: string;
}

export interface VerifyPasswordResetCodeRequest {
  challengeId: string;
  code: string;
}

export interface ResetPasswordRequest {
  challengeId: string;
  code: string;
  newPassword: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export interface ForgotPasswordFormValues {
  email: string;
}

