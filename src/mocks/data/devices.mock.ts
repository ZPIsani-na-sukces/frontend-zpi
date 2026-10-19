import type { DeviceDto } from '../../types/devices.types';

export const mockSeniorDevices: Record<string, DeviceDto[]> = {
  'sen-1': [
    {
      deviceId: 'dev-1',
      platform: 'android',
      appVersion: '1.2.0',
      monitoringEnabled: true,
      registeredAt: new Date(Date.now() - 30 * 24 * 3600 * 1000).toISOString(),
      lastOnlineAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
      latestBattery: {
        levelPercent: 78,
        isCharging: false,
        capturedAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
      },
    },
  ],
  'sen-2': [
    {
      deviceId: 'dev-2',
      platform: 'ios',
      appVersion: '1.2.0',
      monitoringEnabled: true,
      registeredAt: new Date(Date.now() - 14 * 24 * 3600 * 1000).toISOString(),
      lastOnlineAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
      latestBattery: {
        levelPercent: 14,
        isCharging: false,
        capturedAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
      },
    },
  ],
};

