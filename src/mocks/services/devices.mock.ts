import { mockSeniorDevices } from '../data/devices.mock';
import type { DeviceDto } from '../../types/devices.types';

const withDelay = <T>(fn: () => T): Promise<T> =>
  new Promise((resolve, reject) =>
    setTimeout(() => {
      try {
        resolve(fn());
      } catch (e) {
        reject(e);
      }
    }, 250)
  );

export const devicesMockService = {
  getSeniorDevices: async (seniorId: string): Promise<DeviceDto[]> => {
    return withDelay(() => {
      const existing = mockSeniorDevices[seniorId];
      if (existing) {
        return existing;
      }

      return [
        {
          deviceId: `dev-${seniorId}`,
          platform: 'android',
          appVersion: '1.2.0',
          monitoringEnabled: true,
          registeredAt: new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString(),
          lastOnlineAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
          latestBattery: {
            levelPercent: 64,
            isCharging: true,
            capturedAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
          },
        },
      ];
    });
  },
};

