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
  getSeniors: (search?: string) => {
    const query = search ? `?search=${encodeURIComponent(search)}` : '';
    return apiClient.get<PageDto<SeniorSummaryDto>>(`/me/seniors${query}`);
  },

  getCareInvitations: (direction: 'received' | 'sent' = 'received', status?: InvitationStatus) => {
    const params = new URLSearchParams();
    params.append('direction', direction);
    if (status) {
      params.append('status', status);
    }
    return apiClient.get<PageDto<CareInvitationDto>>(`/me/care-invitations?${params.toString()}`);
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
