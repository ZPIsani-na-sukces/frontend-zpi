import { ApiError } from '../../api/apiError';
import type {
  CareInvitationDto,
  CareRelationshipDto,
  InvitationCodeRequest,
  InvitationPreviewDto,
  PageDto,
  SeniorSummaryDto,
} from '../../types/care.types';
import {
  mockSeniors,
  mockPendingInvitations,
  mockCurrentUser,
  type MockStoredInvitation,
} from '../data/care.mock';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const CODE_REGEX = /^[0-9]{6}$/;
const FIFTEEN_MINUTES_MS = 15 * 60 * 1000;

let memorySeniors: SeniorSummaryDto[] = [...mockSeniors];
let memoryInvitations: MockStoredInvitation[] = [...mockPendingInvitations];

const generateSixDigitCode = (): string => {
  for (let attempt = 0; attempt < 10; attempt++) {
    const candidate = Math.floor(Math.random() * 1_000_000)
      .toString()
      .padStart(6, '0');
    if (!memoryInvitations.some((inv) => inv.code === candidate)) {
      return candidate;
    }
  }
  return '999999';
};

const validateCodeFormat = (code: string) => {
  if (!CODE_REGEX.test(code)) {
    throw new ApiError(400, 'Kod zaproszenia musi składać się z 6 cyfr.', {
      code: 'validationFailed',
    });
  }
};

const findAccessibleInvitation = (code: string): MockStoredInvitation => {
  validateCodeFormat(code);
  const now = Date.now();
  const invitation = memoryInvitations.find(
    (row) => row.code === code && new Date(row.expiresAt).getTime() > now
  );

  if (!invitation) {
    throw new ApiError(404, 'The resource was not found.', {
      code: 'resourceNotFound',
    });
  }

  if (
    invitation.sender.userId === mockCurrentUser.userId ||
    invitation.sender.role === mockCurrentUser.role
  ) {
    throw new ApiError(403, 'This operation is not allowed.', {
      code: 'operationForbidden',
    });
  }

  if (
    invitation.status === 'accepted' &&
    invitation.recipientUserId !== mockCurrentUser.userId
  ) {
    throw new ApiError(409, 'This operation is not available in the current state.', {
      code: 'invalidState',
    });
  }

  return invitation;
};

export const careMockService = {
  getSeniors: async (
    search?: string,
    cursor?: string,
    limit: number = 5
  ): Promise<PageDto<SeniorSummaryDto>> => {
    await delay(400);
    let items = memorySeniors;
    if (search) {
      const s = search.toLowerCase();
      items = items.filter(
        (i) =>
          i.senior.firstName.toLowerCase().includes(s) ||
          i.senior.lastName.toLowerCase().includes(s)
      );
    }
    let startIndex = 0;
    if (cursor) {
      startIndex = parseInt(cursor, 10);
    }
    const pageItems = items.slice(startIndex, startIndex + limit);
    return {
      items: pageItems,
      nextCursor:
        startIndex + limit < items.length
          ? (startIndex + limit).toString()
          : null,
    };
  },

  createCareInvitation: async (): Promise<CareInvitationDto> => {
    await delay(500);
    const now = Date.now();
    memoryInvitations = memoryInvitations.filter(
      (row) =>
        !(
          row.sender.userId === mockCurrentUser.userId &&
          new Date(row.expiresAt).getTime() <= now
        )
    );

    const existing = memoryInvitations.find(
      (row) =>
        row.sender.userId === mockCurrentUser.userId && row.status === 'pending'
    );

    if (existing) {
      return {
        code: existing.code,
        status: existing.status,
        createdAt: existing.createdAt,
        expiresAt: existing.expiresAt,
      };
    }

    const createdAt = new Date(now).toISOString();
    const expiresAt = new Date(now + FIFTEEN_MINUTES_MS).toISOString();
    const newInvitation: MockStoredInvitation = {
      code: generateSixDigitCode(),
      sender: mockCurrentUser,
      recipientUserId: null,
      relationshipId: null,
      status: 'pending',
      createdAt,
      expiresAt,
    };
    memoryInvitations.push(newInvitation);

    return {
      code: newInvitation.code,
      status: newInvitation.status,
      createdAt: newInvitation.createdAt,
      expiresAt: newInvitation.expiresAt,
    };
  },

  getCareInvitationPreview: async (code: string): Promise<InvitationPreviewDto> => {
    await delay(400);
    const invitation = findAccessibleInvitation(code);
    return {
      sender: {
        firstName: invitation.sender.firstName,
        role: invitation.sender.role,
      },
      status: invitation.status,
      createdAt: invitation.createdAt,
      expiresAt: invitation.expiresAt,
    };
  },

  acceptCareInvitation: async (
    data: InvitationCodeRequest
  ): Promise<CareRelationshipDto> => {
    await delay(500);
    const invitation = findAccessibleInvitation(data.code);

    const seniorUser =
      invitation.sender.role === 'senior' ? invitation.sender : mockCurrentUser;
    const caretakerUser =
      invitation.sender.role === 'caretaker' ? invitation.sender : mockCurrentUser;

    if (invitation.status === 'accepted' && invitation.relationshipId) {
      const existingSenior = memorySeniors.find(
        (s) => s.relationshipId === invitation.relationshipId
      );
      return {
        relationshipId: invitation.relationshipId,
        senior: existingSenior?.senior ?? seniorUser,
        caretaker: caretakerUser,
        status: existingSenior ? 'active' : 'removed',
        createdAt: invitation.createdAt,
        removedAt: existingSenior ? null : new Date().toISOString(),
      };
    }

    const alreadyLinked = memorySeniors.some(
      (s) => s.senior.userId === seniorUser.userId
    );
    if (alreadyLinked) {
      throw new ApiError(409, 'An active care relationship already exists.', {
        code: 'relationshipAlreadyExists',
      });
    }

    const respondedAt = new Date().toISOString();
    const relationshipId = `rel-${Date.now()}`;
    invitation.status = 'accepted';
    invitation.recipientUserId = mockCurrentUser.userId;
    invitation.relationshipId = relationshipId;

    memorySeniors = [
      {
        relationshipId,
        senior: seniorUser,
      },
      ...memorySeniors,
    ];

    return {
      relationshipId,
      senior: seniorUser,
      caretaker: caretakerUser,
      status: 'active',
      createdAt: respondedAt,
      removedAt: null,
    };
  },

  removeCareRelationship: async (relationshipId: string): Promise<void> => {
    await delay(400);
    const exists = memorySeniors.some((s) => s.relationshipId === relationshipId);
    if (!exists) {
      throw new ApiError(404, 'The resource was not found.', {
        code: 'resourceNotFound',
      });
    }
    memorySeniors = memorySeniors.filter((s) => s.relationshipId !== relationshipId);
  },
};
