import type { IncidentDto } from '../../types/incidents.types';

export const mockIncidents: IncidentDto[] = [
  {
    incidentId: 'inc-101',
    seniorId: 'sen-1',
    deviceId: 'dev-1',
    type: 'sos',
    status: 'open',
    occurredAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    receivedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    position: {
      coordinates: {
        latitude: 51.1079,
        longitude: 17.0385,
      },
      accuracyMeters: 5,
      speedMps: 0,
      capturedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    },
    details: {
      kind: 'sos',
    },
    acknowledgedAt: null,
    acknowledgedBy: null,
    resolvedAt: null,
    resolvedBy: null,
    resolutionNote: null,
  },
  {
    incidentId: 'inc-102',
    seniorId: 'sen-1',
    deviceId: 'dev-1',
    type: 'geofenceExit',
    status: 'acknowledged',
    occurredAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    receivedAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    position: {
      coordinates: {
        latitude: 51.112,
        longitude: 17.045,
      },
      accuracyMeters: 10,
      speedMps: 1.2,
      capturedAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    },
    details: {
      kind: 'geofenceExit',
      zoneId: 'zone-1',
      zoneName: 'Okolice Domu (promień 500m)',
    },
    acknowledgedAt: new Date(Date.now() - 1.8 * 3600 * 1000).toISOString(),
    acknowledgedBy: {
      userId: 'care-123',
      firstName: 'Anna',
      lastName: 'Nowak',
      role: 'caretaker',
    },
    resolvedAt: null,
    resolvedBy: null,
    resolutionNote: null,
  },
  {
    incidentId: 'inc-103',
    seniorId: 'sen-2',
    deviceId: 'dev-2',
    type: 'lowBattery',
    status: 'resolved',
    occurredAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
    receivedAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
    position: null,
    details: {
      kind: 'lowBattery',
      batteryLevelPercent: 12,
    },
    acknowledgedAt: new Date(Date.now() - 23.5 * 3600 * 1000).toISOString(),
    acknowledgedBy: {
      userId: 'care-123',
      firstName: 'Anna',
      lastName: 'Nowak',
      role: 'caretaker',
    },
    resolvedAt: new Date(Date.now() - 23 * 3600 * 1000).toISOString(),
    resolvedBy: {
      userId: 'care-123',
      firstName: 'Anna',
      lastName: 'Nowak',
      role: 'caretaker',
    },
    resolutionNote: 'Podopieczna podłączyła telefon do ładowania.',
  },
];

