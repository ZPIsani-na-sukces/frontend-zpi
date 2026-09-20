import type { CareInvitationDto, CreateCareInvitationRequest, InvitationStatus, PageDto, SeniorSummaryDto } from '../../types/care.types';
import { mockSeniors, mockSentInvitations, mockCurrentUser } from '../data/care.mock';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const memorySeniors = [...mockSeniors];
const memoryInvitations = [...mockSentInvitations];

export const careMockService = {
  getSeniors: async (search?: string): Promise<PageDto<SeniorSummaryDto>> => {
    await delay(500);
    let items = memorySeniors;
    if (search) {
      const s = search.toLowerCase();
      items = items.filter(i => 
        i.senior.firstName.toLowerCase().includes(s) || 
        i.senior.lastName.toLowerCase().includes(s)
      );
    }
    return {
      items,
      nextCursor: null
    };
  },

  getCareInvitations: async (direction: 'received' | 'sent' = 'received', status?: InvitationStatus): Promise<PageDto<CareInvitationDto>> => {
    await delay(500);
    let items = memoryInvitations.filter(i => 
      direction === 'sent' 
        ? i.sender.userId === mockCurrentUser.userId 
        : i.recipient.userId === mockCurrentUser.userId
    );
    if (status) {
      items = items.filter(i => i.status === status);
    }
    return {
      items,
      nextCursor: null
    };
  },

  createCareInvitation: async (data: CreateCareInvitationRequest): Promise<CareInvitationDto> => {
    await delay(800);
    const newInv: CareInvitationDto = {
      invitationId: `inv-${Date.now()}`,
      sender: mockCurrentUser,
      recipient: {
        userId: `sen-mock-${Date.now()}`,
        firstName: data.recipientIdentifier.split('@')[0] || 'Nowy',
        lastName: 'Senior',
        role: 'senior'
      },
      status: 'pending',
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 86400000 * 7).toISOString(),
      respondedAt: null
    };
    memoryInvitations.push(newInv);
    return newInv;
  }
};
