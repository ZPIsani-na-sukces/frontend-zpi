import { env } from '../config/env';
import { incidentsApi } from '../api/incidents.api';
import { incidentsMockService } from '../mocks/services/incidents.mock';
import type {
  GetIncidentsParams,
  IncidentDto,
  PageOfIncidentDto,
  ResolveIncidentRequest,
} from '../types/incidents.types';

export const incidentsService = {
  getIncidents: (
    seniorId: string,
    params?: GetIncidentsParams
  ): Promise<PageOfIncidentDto> => {
    return env.USE_MOCKS
      ? incidentsMockService.getIncidents(seniorId, params)
      : incidentsApi.getIncidents(seniorId, params);
  },

  getIncidentById: (
    seniorId: string,
    incidentId: string
  ): Promise<IncidentDto> => {
    return env.USE_MOCKS
      ? incidentsMockService.getIncidentById(seniorId, incidentId)
      : incidentsApi.getIncidentById(seniorId, incidentId);
  },

  acknowledgeIncident: (
    seniorId: string,
    incidentId: string
  ): Promise<IncidentDto> => {
    return env.USE_MOCKS
      ? incidentsMockService.acknowledgeIncident(seniorId, incidentId)
      : incidentsApi.acknowledgeIncident(seniorId, incidentId);
  },

  resolveIncident: (
    seniorId: string,
    incidentId: string,
    data: ResolveIncidentRequest
  ): Promise<IncidentDto> => {
    return env.USE_MOCKS
      ? incidentsMockService.resolveIncident(seniorId, incidentId, data)
      : incidentsApi.resolveIncident(seniorId, incidentId, data);
  },
};

