import { apiClient } from './client';
import type {
  GetIncidentsParams,
  IncidentDto,
  PageOfIncidentDto,
  ResolveIncidentRequest,
} from '../types/incidents.types';

export const incidentsApi = {
  getIncidents: (
    seniorId: string,
    params?: GetIncidentsParams
  ): Promise<PageOfIncidentDto> => {
    return apiClient.get<PageOfIncidentDto>(`/seniors/${seniorId}/incidents`, {
      type: params?.type,
      status: params?.status,
      from: params?.from,
      to: params?.to,
      cursor: params?.cursor,
      limit: params?.limit,
    });
  },

  getIncidentById: (
    seniorId: string,
    incidentId: string
  ): Promise<IncidentDto> => {
    return apiClient.get<IncidentDto>(
      `/seniors/${seniorId}/incidents/${incidentId}`
    );
  },

  acknowledgeIncident: (
    seniorId: string,
    incidentId: string
  ): Promise<IncidentDto> => {
    return apiClient.post<IncidentDto>(
      `/seniors/${seniorId}/incidents/${incidentId}/acknowledge`
    );
  },

  resolveIncident: (
    seniorId: string,
    incidentId: string,
    data: ResolveIncidentRequest
  ): Promise<IncidentDto> => {
    return apiClient.post<IncidentDto, ResolveIncidentRequest>(
      `/seniors/${seniorId}/incidents/${incidentId}/resolve`,
      data
    );
  },
};

