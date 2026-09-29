import type { CareInvitationDto, SeniorSummaryDto, UserSummaryDto } from '../../types/care.types';

export const mockCurrentUser: UserSummaryDto = {
  userId: 'care-123',
  firstName: 'Anna',
  lastName: 'Nowak',
  role: 'caretaker'
};

export const mockSeniors: SeniorSummaryDto[] = [
  {
    relationshipId: 'rel-1',
    senior: {
      userId: 'sen-1',
      firstName: 'Jan',
      lastName: 'Kowalski',
      role: 'senior'
    }
  },
  {
    relationshipId: 'rel-2',
    senior: {
      userId: 'sen-2',
      firstName: 'Maria',
      lastName: 'Wiśniewska',
      role: 'senior'
    }
  }
];

export const mockSentInvitations: CareInvitationDto[] = [
  {
    invitationId: 'inv-1',
    sender: mockCurrentUser,
    recipient: {
      userId: 'sen-3',
      firstName: 'Piotr',
      lastName: 'Zieliński',
      role: 'senior'
    },
    status: 'pending',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    expiresAt: new Date(Date.now() + 86400000 * 6).toISOString(),
    respondedAt: null
  }
];


for (let i = 3; i <= 25; i++) {
  mockSeniors.push({
    relationshipId: `rel-${i}`,
    senior: {
      userId: `sen-${i}`,
      firstName: `Senior ${i}`,
      lastName: `Nazwisko ${i}`,
      role: 'senior'
    }
  });

  mockSentInvitations.push({
    invitationId: `inv-${i}`,
    sender: mockCurrentUser,
    recipient: {
      userId: `sen-inv-${i}`,
      firstName: `Oczekujący ${i}`,
      lastName: `Senior ${i}`,
      role: 'senior'
    },
    status: 'pending',
    createdAt: new Date(Date.now() - i * 86400000).toISOString(),
    expiresAt: new Date(Date.now() + i * 86400000).toISOString(),
    respondedAt: null
  });
}
