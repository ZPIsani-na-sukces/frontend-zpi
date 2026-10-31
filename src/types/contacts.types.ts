import type { UserSummaryDto, UUID, Instant } from './care.types';

export interface SaveContactRequest {
  displayName: string;
  firstName: string | null;
  lastName: string | null;
  relationshipLabel: string | null;
  phoneNumber: string;
  isActive: boolean;
}

export interface ContactDto extends SaveContactRequest {
  contactId: UUID;
  seniorId: UUID;
  createdBy: UserSummaryDto;
  createdAt: Instant;
  updatedAt: Instant;
  version: number;
}

export interface SaveContactSettingsRequest {
  seniorEditingLocked: boolean;
}

export interface ContactSettingsDto extends SaveContactSettingsRequest {
  seniorId: UUID;
  version: number;
}
