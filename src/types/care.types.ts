export type UUID = string;
export type Instant = string;

export type Role = "senior" | "caretaker";

export interface PageDto<T> {
  items: T[];
  nextCursor: string | null;
}

export type CursorPageDto<T> = PageDto<T>;

export interface UserSummaryDto {
  userId: UUID;
  firstName: string;
  lastName: string;
  role: Role;
}

export interface SeniorSummaryDto {
  senior: UserSummaryDto;
  relationshipId: UUID;
}

export interface CareRelationshipDto {
  relationshipId: UUID;
  senior: UserSummaryDto;
  caretaker: UserSummaryDto;
  status: "active" | "removed";
  createdAt: Instant;
  removedAt: Instant | null;
}

export type InvitationStatus = "pending" | "accepted";

export interface CareInvitationDto {
  code: string;
  status: InvitationStatus;
  createdAt: Instant;
  expiresAt: Instant;
}

export interface InvitationSenderDto {
  firstName: string;
  role: Role;
}

export interface InvitationPreviewDto {
  sender: InvitationSenderDto;
  status: InvitationStatus;
  createdAt: Instant;
  expiresAt: Instant;
}

export interface InvitationCodeRequest {
  code: string;
}

export type InvitationTabId = "enter-code" | "generate-code";
