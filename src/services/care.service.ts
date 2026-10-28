import { env } from '../config/env';
import { careApi } from '../api/care.api';
import { careMockService } from '../mocks/services/care.mock';
import type {
  CareInvitationDto,
  CareRelationshipDto,
  InvitationCodeRequest,
  InvitationPreviewDto,
  PageDto,
  SeniorSummaryDto,
} from '../types/care.types';

export const careService = {
  getSeniors: (
    search?: string,
    cursor?: string,
    limit?: number
  ): Promise<PageDto<SeniorSummaryDto>> => {
    return env.USE_MOCKS
      ? careMockService.getSeniors(search, cursor, limit)
      : careApi.getSeniors(search, cursor, limit);
  },

  createCareInvitation: (): Promise<CareInvitationDto> => {
    return env.USE_MOCKS
      ? careMockService.createCareInvitation()
      : careApi.createCareInvitation();
  },

  getCareInvitationPreview: (code: string): Promise<InvitationPreviewDto> => {
    return env.USE_MOCKS
      ? careMockService.getCareInvitationPreview(code)
      : careApi.getCareInvitationPreview(code);
  },

  acceptCareInvitation: (
    data: InvitationCodeRequest
  ): Promise<CareRelationshipDto> => {
    return env.USE_MOCKS
      ? careMockService.acceptCareInvitation(data)
      : careApi.acceptCareInvitation(data);
  },

  removeCareRelationship: (relationshipId: string): Promise<void> => {
    return env.USE_MOCKS
      ? careMockService.removeCareRelationship(relationshipId)
      : careApi.removeCareRelationship(relationshipId);
  },
};
