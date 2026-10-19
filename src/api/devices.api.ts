import { apiClient } from './client';
import type { DeviceDto } from '../types/devices.types';

export const devicesApi = {
  getSeniorDevices: async (seniorId: string): Promise<DeviceDto[]> => {
    return apiClient.get<DeviceDto[]>(`/seniors/${seniorId}/devices`);
  },
};

