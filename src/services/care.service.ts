import { env } from '../config/env';
import { careApi } from '../api/care.api';
import { careMockService } from '../mocks/services/care.mock';
import type { CareInvitationDto, CreateCareInvitationRequest, InvitationStatus, PageDto, SeniorSummaryDto } from '../types/care.types';

export const careService = {
  getSeniors: (search?: string, cursor?: string, limit?: number): Promise<PageDto<SeniorSummaryDto>> => {
    return env.USE_MOCKS ? careMockService.getSeniors(search, cursor, limit) : careApi.getSeniors(search, cursor, limit);
  },

  getCareInvitations: (direction?: 'received' | 'sent', status?: InvitationStatus, cursor?: string, limit?: number): Promise<PageDto<CareInvitationDto>> => {
    return env.USE_MOCKS ? careMockService.getCareInvitations(direction, status, cursor, limit) : careApi.getCareInvitations(direction, status, cursor, limit);
  },

  createCareInvitation: (data: CreateCareInvitationRequest): Promise<CareInvitationDto> => {
    return env.USE_MOCKS ? careMockService.createCareInvitation(data) : careApi.createCareInvitation(data);
  }
};
