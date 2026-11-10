export type AccountRole = 'senior' | 'caretaker';

export type AccountStatus =
  | 'pendingPhoneVerification'
  | 'active'
  | 'blocked'
  | 'pendingDeletion';

export type ChallengeChannel = 'sms' | 'email';

export interface AccountDto {
  userId: string;
  id?: string;
  role: AccountRole;
  firstName: string;
  lastName: string;
  email: string | null;
  phoneNumber: string;
  phoneVerified: boolean;
  emailVerified: boolean;
  status: AccountStatus;
  version: number;
}

export interface ChallengeDto {
  challengeId: string;
  channel: ChallengeChannel;
  expiresAt: string;
  resendAfter: string;
}

export interface RegistrationDto {
  userId: string;
  status: AccountStatus;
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

export interface UpdateProfileRequest {
  firstName: string;
  lastName: string;
}

export interface StartEmailChangeRequest {
  email: string;
}

export interface UpdateEmailRequest {
  challengeId: string;
  code: string;
}

export interface StartPhoneNumberChangeRequest {
  phoneNumber: string;
}

export interface UpdatePhoneNumberRequest {
  challengeId: string;
  code: string;
}

export interface AccountVerificationStatusDto {
  phoneVerified: boolean;
  emailVerified: boolean;
}

export interface ConfirmEmailVerificationRequest {
  challengeId: string;
  code: string;
}

export interface DeleteAccountRequest {
  password: string;
}

export interface AccountDeletionDto {
  deletionScheduledAt: string;
}

export interface ForgotPasswordFormValues {
  email: string;
}

