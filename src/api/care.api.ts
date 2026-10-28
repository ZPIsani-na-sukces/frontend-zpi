import { apiClient } from './client';
import type {
  PageDto,
  SeniorSummaryDto,
  CareInvitationDto,
  InvitationPreviewDto,
  InvitationCodeRequest,
  CareRelationshipDto,
} from '../types/care.types';

export const careApi = {
  getSeniors: (search?: string, cursor?: string, limit?: number) => {
    return apiClient.get<PageDto<SeniorSummaryDto>>('/me/seniors', {
      search,
      cursor,
      limit,
    });
  },

  createCareInvitation: () => {
    return apiClient.post<CareInvitationDto>('/care-invitations');
  },

  getCareInvitationPreview: (code: string) => {
    return apiClient.get<InvitationPreviewDto>(`/care-invitations/${code}`);
  },

  acceptCareInvitation: (data: InvitationCodeRequest) => {
    return apiClient.post<CareRelationshipDto, InvitationCodeRequest>(
      '/care-invitations/accept',
      data
    );
  },

  removeCareRelationship: (relationshipId: string) => {
    return apiClient.delete(`/care-relationships/${relationshipId}`);
  },
};
