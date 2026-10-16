import type { GeoZoneDto, HomeAddressDto, LatestLocationDto } from '../../types/geozones.types';

export const mockHomeAddresses: Record<string, HomeAddressDto> = {
  'sen-1': {
    seniorId: 'sen-1',
    countryCode: 'PL',
    postalCode: '00-001',
    city: 'Warszawa',
    street: 'Marszałkowska',
    buildingNumber: '1',
    apartmentNumber: '2',
    coordinates: { latitude: 52.2297, longitude: 21.0122 },
    formattedAddress: 'Marszałkowska 1/2, 00-001 Warszawa, PL',
    updatedAt: new Date().toISOString(),
    version: 1,
  }
};

export const mockLatestLocations: Record<string, LatestLocationDto> = {
  'sen-1': {
    deviceId: 'dev-1',
    coordinates: { latitude: 52.2305, longitude: 21.0138 },
    accuracyMeters: 12.5,
    speedMps: 0.8,
    capturedAt: new Date().toISOString(),
    receivedAt: new Date().toISOString(),
  },
  'sen-2': {
    deviceId: 'dev-2',
    coordinates: { latitude: 52.2285, longitude: 21.0105 },
    accuracyMeters: 15.0,
    speedMps: 0.0,
    capturedAt: new Date().toISOString(),
    receivedAt: new Date().toISOString(),
  },
};

export const mockGeozones: GeoZoneDto[] = [
  {
    zoneId: 'zone-1',
    seniorId: 'sen-1',
    name: 'Dom (Okolica)',
    center: { latitude: 52.2297, longitude: 21.0122 },
    radiusMeters: 500,
    isActive: true,
    smsOnExitEnabled: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    version: 1,
  },
  {
    zoneId: 'zone-2',
    seniorId: 'sen-1',
    name: 'Sklep Spożywczy',
    center: { latitude: 52.2310, longitude: 21.0155 },
    radiusMeters: 100,
    isActive: true,
    smsOnExitEnabled: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    version: 1,
  },
  {
    zoneId: 'zone-3',
    seniorId: 'sen-1',
    name: 'Park przychodnia',
    center: { latitude: 52.2280, longitude: 21.0090 },
    radiusMeters: 300,
    isActive: true,
    smsOnExitEnabled: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    version: 1,
  },
  {
    zoneId: 'zone-4',
    seniorId: 'sen-1',
    name: 'Działka',
    center: { latitude: 52.2000, longitude: 21.0500 },
    radiusMeters: 800,
    isActive: false,
    smsOnExitEnabled: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    version: 1,
  },
  {
    zoneId: 'zone-5',
    seniorId: 'sen-1',
    name: 'Kościół',
    center: { latitude: 52.2250, longitude: 21.0200 },
    radiusMeters: 150,
    isActive: true,
    smsOnExitEnabled: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    version: 1,
  }
];
