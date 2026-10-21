import { mockGeozones, mockHomeAddresses, mockLatestLocations } from '../data/geozones.mock';
import type { GeoZoneDto, HomeAddressDto, SaveGeoZoneRequest, SaveHomeAddressRequest, DetectAddressRequest, DetectedAddressDto, LatestLocationDto } from '../../types/geozones.types';

const withDelay = <T>(fn: () => T): Promise<T> => 
  new Promise((resolve, reject) => setTimeout(() => {
    try { resolve(fn()); } catch(e) { reject(e); }
  }, 300));
const generateUUID = () => crypto.randomUUID();
const getCurrentInstant = () => new Date().toISOString();

const geozones = [...mockGeozones];
const homeAddresses = { ...mockHomeAddresses };
const latestLocations = { ...mockLatestLocations };

export const geozonesMockService = {
  getHomeAddress: async (seniorId: string): Promise<HomeAddressDto> => {
    return withDelay(() => {
      const address = homeAddresses[seniorId];
      if (!address) {
        throw new Error('Not found');
      }
      return address;
    });
  },

  getLatestLocation: async (seniorId: string): Promise<LatestLocationDto> => {
    return withDelay(() => {
      const location = latestLocations[seniorId];
      if (!location) {
        throw new Error('Not found');
      }
      return {
        ...location,
        capturedAt: getCurrentInstant(),
        receivedAt: getCurrentInstant(),
      };
    });
  },

  updateHomeAddress: async (seniorId: string, data: SaveHomeAddressRequest, _etag?: string | number): Promise<HomeAddressDto> => {
    return withDelay(() => {
      const newAddress: HomeAddressDto = {
        ...data,
        seniorId,
        formattedAddress: `${data.street || ''} ${data.buildingNumber}${data.apartmentNumber ? '/' + data.apartmentNumber : ''}, ${data.postalCode} ${data.city}, ${data.countryCode}`,
        updatedAt: getCurrentInstant(),
        version: (homeAddresses[seniorId]?.version || 0) + 1,
      };
      homeAddresses[seniorId] = newAddress;
      return newAddress;
    });
  },

  detectAddress: async (_seniorId: string, data: DetectAddressRequest): Promise<DetectedAddressDto> => {
    return withDelay(() => {
      return {
        displayName: 'Test Address',
        coordinates: { latitude: data.latitude, longitude: data.longitude },
        address: {
          road: 'Marszalkowska',
          houseNumber: '1',
          postcode: '00-001',
          city: 'Warszawa',
          town: null,
          village: null,
          state: 'mazowieckie',
          country: 'Poland',
          countryCode: 'PL'
        }
      };
    });
  },

  getGeozones: async (seniorId: string, isActive?: boolean): Promise<GeoZoneDto[]> => {
    return withDelay(() => {
      let filtered = geozones.filter(z => z.seniorId === seniorId);
      if (isActive !== undefined) {
        filtered = filtered.filter(z => z.isActive === isActive);
      }
      return filtered;
    });
  },

  getGeozone: async (seniorId: string, zoneId: string): Promise<GeoZoneDto> => {
    return withDelay(() => {
      const zone = geozones.find(z => z.seniorId === seniorId && z.zoneId === zoneId);
      if (!zone) throw new Error('Not found');
      return zone;
    });
  },

  createGeozone: async (seniorId: string, data: SaveGeoZoneRequest): Promise<GeoZoneDto> => {
    return withDelay(() => {
      const newZone: GeoZoneDto = {
        ...data,
        zoneId: generateUUID(),
        seniorId,
        createdAt: getCurrentInstant(),
        updatedAt: getCurrentInstant(),
        version: 1,
      };
      geozones.push(newZone);
      return newZone;
    });
  },

  updateGeozone: async (seniorId: string, zoneId: string, data: SaveGeoZoneRequest, _etag?: string | number): Promise<GeoZoneDto> => {
    return withDelay(() => {
      const index = geozones.findIndex(z => z.seniorId === seniorId && z.zoneId === zoneId);
      if (index === -1) throw new Error('Not found');
      
      const updatedZone: GeoZoneDto = {
        ...geozones[index],
        ...data,
        updatedAt: getCurrentInstant(),
        version: geozones[index].version + 1,
      };
      geozones[index] = updatedZone;
      return updatedZone;
    });
  },

  deleteGeozone: async (seniorId: string, zoneId: string, _etag?: string | number): Promise<void> => {
    return withDelay(() => {
      const index = geozones.findIndex(z => z.seniorId === seniorId && z.zoneId === zoneId);
      if (index === -1) throw new Error('Not found');
      geozones.splice(index, 1);
    });
  }
};
