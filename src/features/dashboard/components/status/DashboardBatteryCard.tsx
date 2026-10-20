import React from 'react';
import { Battery, BatteryCharging, BatteryLow } from 'lucide-react';
import { Badge } from '../../../../components/ui/Badge';
import { Spinner } from '../../../../components/ui/Spinner';
import type { DeviceDto } from '../../../../types/devices.types';
import { LOW_BATTERY_THRESHOLD_PERCENT } from '../../constants';
import { formatTime } from '../../utils/formatters';
import { DashboardStatCard } from '../DashboardStatCard';

export interface DashboardBatteryCardProps {
  device: DeviceDto | undefined;
  isLoading: boolean;
}

const BatteryIcon: React.FC<{ isCharging: boolean; isLow: boolean }> = ({ isCharging, isLow }) => {
  if (isCharging) return <BatteryCharging className="w-5 h-5 text-gray-400 shrink-0" />;
  if (isLow) return <BatteryLow className="w-5 h-5 text-error shrink-0" />;
  return <Battery className="w-5 h-5 text-gray-400 shrink-0" />;
};

const getDeviceSummary = (device: DeviceDto | undefined): string => {
  if (!device) return 'Brak sparowanego urządzenia';
  const platform = device.platform === 'ios' ? 'iOS' : 'Android';
  const monitoring = device.monitoringEnabled ? 'Monitoring wł.' : 'Monitoring wył.';
  return `${platform} | ${monitoring}`;
};

export const DashboardBatteryCard: React.FC<DashboardBatteryCardProps> = ({ device, isLoading }) => {
  const batteryLevel = device?.latestBattery?.levelPercent ?? null;
  const isCharging = device?.latestBattery?.isCharging ?? false;
  const isLow =
    batteryLevel !== null && batteryLevel <= LOW_BATTERY_THRESHOLD_PERCENT && !isCharging;

  const renderValue = () => {
    if (isLoading) return <Spinner size="sm" />;
    if (batteryLevel === null) {
      return <div className="text-title-medium font-bold text-gray-400">Brak danych</div>;
    }
    return (
      <div className="flex items-baseline gap-2">
        <span className="text-headline-small font-bold text-gray-900">{batteryLevel}%</span>
        {isCharging && <span className="text-body-small text-gray-500">Ładowanie</span>}
        {isLow && (
          <Badge variant="error" size="sm">
            Niski poziom
          </Badge>
        )}
      </div>
    );
  };

  return (
    <DashboardStatCard
      title="Bateria urządzenia"
      icon={<BatteryIcon isCharging={isCharging} isLow={isLow} />}
      footer={
        <>
          <span className="truncate">{getDeviceSummary(device)}</span>
          {device?.lastOnlineAt && (
            <span className="shrink-0 ml-2">{formatTime(device.lastOnlineAt)}</span>
          )}
        </>
      }
    >
      {renderValue()}
    </DashboardStatCard>
  );
};

