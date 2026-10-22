import { env } from '../config/env';
import { geozonesApi } from '../api/geozones.api';
import { geozonesMockService } from '../mocks/services/geozones.mock';
import type { GeoZoneDto, HomeAddressDto, SaveGeoZoneRequest, SaveHomeAddressRequest, DetectAddressRequest, DetectedAddressDto, LatestLocationDto } from '../types/geozones.types';

export const geozonesService = {
  getHomeAddress: (seniorId: string): Promise<HomeAddressDto | null> => {
    return env.USE_MOCKS ? geozonesMockService.getHomeAddress(seniorId) : geozonesApi.getHomeAddress(seniorId);
  },

  updateHomeAddress: (seniorId: string, data: SaveHomeAddressRequest, etag?: string | number): Promise<HomeAddressDto> => {
    return env.USE_MOCKS
      ? geozonesMockService.updateHomeAddress(seniorId, data, etag)
      : geozonesApi.updateHomeAddress(seniorId, data, etag);
  },

  detectAddress: (seniorId: string, data: DetectAddressRequest): Promise<DetectedAddressDto> => {
    return env.USE_MOCKS ? geozonesMockService.detectAddress(seniorId, data) : geozonesApi.detectAddress(seniorId, data);
  },

  getLatestLocation: (seniorId: string): Promise<LatestLocationDto | null> => {
    return env.USE_MOCKS ? geozonesMockService.getLatestLocation(seniorId) : geozonesApi.getLatestLocation(seniorId);
  },

  getGeozones: (seniorId: string, isActive?: boolean): Promise<GeoZoneDto[]> => {
    return env.USE_MOCKS ? geozonesMockService.getGeozones(seniorId, isActive) : geozonesApi.getGeozones(seniorId, isActive);
  },

  getGeozone: (seniorId: string, zoneId: string): Promise<GeoZoneDto> => {
    return env.USE_MOCKS ? geozonesMockService.getGeozone(seniorId, zoneId) : geozonesApi.getGeozone(seniorId, zoneId);
  },

  createGeozone: (seniorId: string, data: SaveGeoZoneRequest): Promise<GeoZoneDto> => {
    return env.USE_MOCKS ? geozonesMockService.createGeozone(seniorId, data) : geozonesApi.createGeozone(seniorId, data);
  },

  updateGeozone: (seniorId: string, zoneId: string, data: SaveGeoZoneRequest, etag: string | number): Promise<GeoZoneDto> => {
    return env.USE_MOCKS
      ? geozonesMockService.updateGeozone(seniorId, zoneId, data, etag)
      : geozonesApi.updateGeozone(seniorId, zoneId, data, etag);
  },

  deleteGeozone: (seniorId: string, zoneId: string, etag: string | number): Promise<void> => {
    return env.USE_MOCKS
      ? geozonesMockService.deleteGeozone(seniorId, zoneId, etag)
      : geozonesApi.deleteGeozone(seniorId, zoneId, etag);
  }
};
