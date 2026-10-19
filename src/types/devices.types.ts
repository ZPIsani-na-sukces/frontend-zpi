import type { UUID, Instant } from './care.types';

export type DevicePlatform = 'android' | 'ios';

export interface DeviceBatteryStatusDto {
  levelPercent: number;
  isCharging: boolean;
  capturedAt: Instant;
}

export interface DeviceDto {
  deviceId: UUID;
  platform: DevicePlatform;
  appVersion: string;
  monitoringEnabled: boolean;
  registeredAt: Instant;
  lastOnlineAt: Instant | null;
  latestBattery?: DeviceBatteryStatusDto | null;
}

