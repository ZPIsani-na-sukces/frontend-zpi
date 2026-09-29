import { apiClient } from './client';
import type {
  PageDto,
  SeniorSummaryDto,
  CareInvitationDto,
  CreateCareInvitationRequest,
  InvitationStatus,
  CareRelationshipDto
} from '../types/care.types';

export const careApi = {
  getSeniors: (search?: string, cursor?: string, limit?: number) => {
    return apiClient.get<PageDto<SeniorSummaryDto>>(`/me/seniors`, { search, cursor, limit });
  },

  getCareInvitations: (direction: 'received' | 'sent' = 'received', status?: InvitationStatus, cursor?: string, limit?: number) => {
    return apiClient.get<PageDto<CareInvitationDto>>(`/me/care-invitations`, { direction, status, cursor, limit });
  },

  createCareInvitation: (data: CreateCareInvitationRequest) => {
    return apiClient.post<CareInvitationDto>('/care-invitations', data);
  },

  acceptCareInvitation: (invitationId: string) => {
    return apiClient.post<CareRelationshipDto>(`/care-invitations/${invitationId}/accept`);
  },

  rejectCareInvitation: (invitationId: string) => {
    return apiClient.post<CareInvitationDto>(`/care-invitations/${invitationId}/reject`);
  },

  deleteCareInvitation: (invitationId: string) => {
    return apiClient.delete(`/care-invitations/${invitationId}`);
  }
};
