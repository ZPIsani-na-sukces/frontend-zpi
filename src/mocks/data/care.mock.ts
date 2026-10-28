import type {
  SeniorSummaryDto,
  UserSummaryDto,
  InvitationStatus,
} from '../../types/care.types';

export interface MockStoredInvitation {
  code: string;
  sender: UserSummaryDto;
  recipientUserId: string | null;
  relationshipId: string | null;
  status: InvitationStatus;
  createdAt: string;
  expiresAt: string;
}

export const mockCurrentUser: UserSummaryDto = {
  userId: 'care-123',
  firstName: 'Anna',
  lastName: 'Nowak',
  role: 'caretaker',
};

export const mockSeniors: SeniorSummaryDto[] = [
  {
    relationshipId: 'rel-1',
    senior: {
      userId: 'sen-1',
      firstName: 'Jan',
      lastName: 'Kowalski',
      role: 'senior',
    },
  },
  {
    relationshipId: 'rel-2',
    senior: {
      userId: 'sen-2',
      firstName: 'Maria',
      lastName: 'Wiśniewska',
      role: 'senior',
    },
  },
];

for (let i = 3; i <= 25; i++) {
  mockSeniors.push({
    relationshipId: `rel-${i}`,
    senior: {
      userId: `sen-${i}`,
      firstName: `Senior ${i}`,
      lastName: `Nazwisko ${i}`,
      role: 'senior',
    },
  });
}

export const mockPendingInvitations: MockStoredInvitation[] = [
  {
    code: '123456',
    sender: {
      userId: 'sen-inv-1',
      firstName: 'Piotr',
      lastName: 'Zieliński',
      role: 'senior',
    },
    recipientUserId: null,
    relationshipId: null,
    status: 'pending',
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
  },
  {
    code: '654321',
    sender: {
      userId: 'sen-inv-2',
      firstName: 'Zofia',
      lastName: 'Dąbrowska',
      role: 'senior',
    },
    recipientUserId: null,
    relationshipId: null,
    status: 'pending',
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
  },
];
