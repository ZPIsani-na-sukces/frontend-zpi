import { apiClient } from './client';
import type { 
  HomeAddressDto, 
  SaveHomeAddressRequest, 
  GeoZoneDto, 
  SaveGeoZoneRequest,
  DetectAddressRequest,
  DetectedAddressDto,
  LatestLocationDto
} from '../types/geozones.types';

export const geozonesApi = {
  getHomeAddress: async (seniorId: string): Promise<HomeAddressDto> => {
    return apiClient.get(`/seniors/${seniorId}/home-address`);
  },

  updateHomeAddress: async (seniorId: string, data: SaveHomeAddressRequest): Promise<HomeAddressDto> => {
    return apiClient.put(`/seniors/${seniorId}/home-address`, data);
  },

  detectAddress: async (seniorId: string, data: DetectAddressRequest): Promise<DetectedAddressDto> => {
    return apiClient.post(`/seniors/${seniorId}/home-address/detect`, data);
  },

  getLatestLocation: async (seniorId: string): Promise<LatestLocationDto> => {
    return apiClient.get(`/seniors/${seniorId}/locations/latest`);
  },

  getGeozones: async (seniorId: string, isActive?: boolean): Promise<GeoZoneDto[]> => {
    const params = new URLSearchParams();
    if (isActive !== undefined) {
      params.append('isActive', String(isActive));
    }
    return apiClient.get(`/seniors/${seniorId}/geozones?${params.toString()}`);
  },

  getGeozone: async (seniorId: string, zoneId: string): Promise<GeoZoneDto> => {
    return apiClient.get(`/seniors/${seniorId}/geozones/${zoneId}`);
  },

  createGeozone: async (seniorId: string, data: SaveGeoZoneRequest): Promise<GeoZoneDto> => {
    return apiClient.post(`/seniors/${seniorId}/geozones`, data);
  },

  updateGeozone: async (seniorId: string, zoneId: string, data: SaveGeoZoneRequest): Promise<GeoZoneDto> => {
    return apiClient.put(`/seniors/${seniorId}/geozones/${zoneId}`, data);
  },

  deleteGeozone: async (seniorId: string, zoneId: string): Promise<void> => {
    return apiClient.delete(`/seniors/${seniorId}/geozones/${zoneId}`);
  }
};
