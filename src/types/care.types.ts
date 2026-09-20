export type UUID = string;
export type Instant = string;

export type Role = "senior" | "caretaker";

export interface PageDto<T> {
  items: T[];
  nextCursor: string | null;
}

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

export type InvitationStatus = "pending" | "accepted" | "rejected" | "cancelled" | "expired";

export interface CareInvitationDto {
  invitationId: UUID;
  sender: UserSummaryDto;
  recipient: UserSummaryDto;
  status: InvitationStatus;
  createdAt: Instant;
  expiresAt: Instant;
  respondedAt: Instant | null;
}

export interface CreateCareInvitationRequest {
  recipientIdentifier: string;
}
