import { env } from '../config/env';
import { careApi } from '../api/care.api';
import { careMockService } from '../mocks/services/care.mock';
import type { CareInvitationDto, CreateCareInvitationRequest, InvitationStatus, PageDto, SeniorSummaryDto } from '../types/care.types';

export const careService = {
  getSeniors: (search?: string): Promise<PageDto<SeniorSummaryDto>> => {
    return env.USE_MOCKS ? careMockService.getSeniors(search) : careApi.getSeniors(search);
  },

  getCareInvitations: (direction?: 'received' | 'sent', status?: InvitationStatus): Promise<PageDto<CareInvitationDto>> => {
    return env.USE_MOCKS ? careMockService.getCareInvitations(direction, status) : careApi.getCareInvitations(direction, status);
  },

  createCareInvitation: (data: CreateCareInvitationRequest): Promise<CareInvitationDto> => {
    return env.USE_MOCKS ? careMockService.createCareInvitation(data) : careApi.createCareInvitation(data);
  }
};
