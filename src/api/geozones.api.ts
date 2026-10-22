import { ApiError, apiClient, formatEtag } from './client';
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
  getHomeAddress: async (seniorId: string): Promise<HomeAddressDto | null> => {
    try {
      return await apiClient.get(`/seniors/${seniorId}/home-address`);
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        return null;
      }
      throw error;
    }
  },

  updateHomeAddress: async (
    seniorId: string,
    data: SaveHomeAddressRequest,
    etag?: string | number
  ): Promise<HomeAddressDto> => {
    return apiClient.put(`/seniors/${seniorId}/home-address`, data, {
      headers: etag !== undefined
        ? { 'If-Match': formatEtag(etag) }
        : { 'If-None-Match': '*' }
    });
  },

  detectAddress: async (seniorId: string, data: DetectAddressRequest): Promise<DetectedAddressDto> => {
    return apiClient.post(`/seniors/${seniorId}/home-address/detect`, data);
  },

  getLatestLocation: async (seniorId: string): Promise<LatestLocationDto | null> => {
    try {
      return await apiClient.get(`/seniors/${seniorId}/locations/latest`);
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        return null;
      }
      throw error;
    }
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

  updateGeozone: async (
    seniorId: string,
    zoneId: string,
    data: SaveGeoZoneRequest,
    etag: string | number
  ): Promise<GeoZoneDto> => {
    return apiClient.put(`/seniors/${seniorId}/geozones/${zoneId}`, data, {
      headers: { 'If-Match': formatEtag(etag) }
    });
  },

  deleteGeozone: async (seniorId: string, zoneId: string, etag: string | number): Promise<void> => {
    return apiClient.delete(`/seniors/${seniorId}/geozones/${zoneId}`, {
      headers: { 'If-Match': formatEtag(etag) }
    });
  }
};
