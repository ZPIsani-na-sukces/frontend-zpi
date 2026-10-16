import { env } from '../config/env';
import { geozonesApi } from '../api/geozones.api';
import { geozonesMockService } from '../mocks/services/geozones.mock';
import type { GeoZoneDto, HomeAddressDto, SaveGeoZoneRequest, SaveHomeAddressRequest, DetectAddressRequest, DetectedAddressDto, LatestLocationDto } from '../types/geozones.types';

export const geozonesService = {
  getHomeAddress: (seniorId: string): Promise<HomeAddressDto> => {
    return env.USE_MOCKS ? geozonesMockService.getHomeAddress(seniorId) : geozonesApi.getHomeAddress(seniorId);
  },

  updateHomeAddress: (seniorId: string, data: SaveHomeAddressRequest): Promise<HomeAddressDto> => {
    return env.USE_MOCKS ? geozonesMockService.updateHomeAddress(seniorId, data) : geozonesApi.updateHomeAddress(seniorId, data);
  },

  detectAddress: (seniorId: string, data: DetectAddressRequest): Promise<DetectedAddressDto> => {
    return env.USE_MOCKS ? geozonesMockService.detectAddress(seniorId, data) : geozonesApi.detectAddress(seniorId, data);
  },

  getLatestLocation: (seniorId: string): Promise<LatestLocationDto> => {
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

  updateGeozone: (seniorId: string, zoneId: string, data: SaveGeoZoneRequest): Promise<GeoZoneDto> => {
    return env.USE_MOCKS ? geozonesMockService.updateGeozone(seniorId, zoneId, data) : geozonesApi.updateGeozone(seniorId, zoneId, data);
  },

  deleteGeozone: (seniorId: string, zoneId: string): Promise<void> => {
    return env.USE_MOCKS ? geozonesMockService.deleteGeozone(seniorId, zoneId) : geozonesApi.deleteGeozone(seniorId, zoneId);
  }
};
