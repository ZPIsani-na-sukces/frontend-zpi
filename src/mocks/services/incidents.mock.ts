import { mockIncidents } from '../data/incidents.mock';
import type {
  GetIncidentsParams,
  IncidentDto,
  PageOfIncidentDto,
  ResolveIncidentRequest,
} from '../../types/incidents.types';

const incidentsStore: IncidentDto[] = [...mockIncidents];

const delay = (ms: number = 200) => new Promise((resolve) => setTimeout(resolve, ms));

export const incidentsMockService = {
  getIncidents: async (
    seniorId: string,
    params?: GetIncidentsParams
  ): Promise<PageOfIncidentDto> => {
    await delay();

    let filtered = incidentsStore.filter((i) => i.seniorId === seniorId);

    if (params?.type) {
      filtered = filtered.filter((i) => i.type === params.type);
    }

    if (params?.status) {
      filtered = filtered.filter((i) => i.status === params.status);
    }

    if (params?.from) {
      const fromDate = new Date(params.from).getTime();
      filtered = filtered.filter((i) => new Date(i.occurredAt).getTime() >= fromDate);
    }

    if (params?.to) {
      const toDate = new Date(params.to).getTime();
      filtered = filtered.filter((i) => new Date(i.occurredAt).getTime() < toDate);
    }

    filtered.sort(
      (a, b) => new Date(b.occurredAt).getTime() - new Date(a.occurredAt).getTime()
    );

    const limit = params?.limit ?? 10;
    let startIndex = 0;

    if (params?.cursor) {
      const cursorIndex = filtered.findIndex((i) => i.incidentId === params.cursor);
      if (cursorIndex !== -1) {
        startIndex = cursorIndex + 1;
      }
    }

    const paginatedItems = filtered.slice(startIndex, startIndex + limit);
    const hasMore = startIndex + limit < filtered.length;
    const nextCursor = hasMore
      ? paginatedItems[paginatedItems.length - 1]?.incidentId ?? null
      : null;

    return {
      items: paginatedItems,
      nextCursor,
    };
  },

  getIncidentById: async (
    seniorId: string,
    incidentId: string
  ): Promise<IncidentDto> => {
    await delay();
    const item = incidentsStore.find(
      (i) => i.seniorId === seniorId && i.incidentId === incidentId
    );
    if (!item) {
      throw new Error(`Incident not found: ${incidentId}`);
    }
    return item;
  },

  acknowledgeIncident: async (
    seniorId: string,
    incidentId: string
  ): Promise<IncidentDto> => {
    await delay();
    const index = incidentsStore.findIndex(
      (i) => i.seniorId === seniorId && i.incidentId === incidentId
    );
    if (index === -1) {
      throw new Error(`Incident not found: ${incidentId}`);
    }

    const current = incidentsStore[index];
    if (current.status === 'open') {
      const updated: IncidentDto = {
        ...current,
        status: 'acknowledged',
        acknowledgedAt: new Date().toISOString(),
        acknowledgedBy: {
          userId: 'care-123',
          firstName: 'Anna',
          lastName: 'Nowak',
          role: 'caretaker',
        },
      };
      incidentsStore[index] = updated;
      return updated;
    }

    return current;
  },

  resolveIncident: async (
    seniorId: string,
    incidentId: string,
    data: ResolveIncidentRequest
  ): Promise<IncidentDto> => {
    await delay();
    const index = incidentsStore.findIndex(
      (i) => i.seniorId === seniorId && i.incidentId === incidentId
    );
    if (index === -1) {
      throw new Error(`Incident not found: ${incidentId}`);
    }

    const current = incidentsStore[index];
    const updated: IncidentDto = {
      ...current,
      status: 'resolved',
      resolvedAt: new Date().toISOString(),
      resolvedBy: {
        userId: 'care-123',
        firstName: 'Anna',
        lastName: 'Nowak',
        role: 'caretaker',
      },
      resolutionNote: data.note,
    };
    incidentsStore[index] = updated;
    return updated;
  },
};

