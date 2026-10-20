import { env } from '../config/env';
import { devicesApi } from '../api/devices.api';
import { devicesMockService } from '../mocks/services/devices.mock';
import type { DeviceDto } from '../types/devices.types';

export const devicesService = {
  getSeniorDevices: (seniorId: string): Promise<DeviceDto[]> => {
    return env.USE_MOCKS
      ? devicesMockService.getSeniorDevices(seniorId)
      : devicesApi.getSeniorDevices(seniorId);
  },
};

