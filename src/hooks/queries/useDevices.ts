import { useQuery } from '@tanstack/react-query';
import { devicesService } from '../../services/devices.service';

export const devicesKeys = {
  all: ['devices'] as const,
  bySenior: (seniorId: string) => [...devicesKeys.all, seniorId] as const,
};

export const useSeniorDevices = (
  seniorId: string | undefined,
  refetchInterval: number = 15000
) => {
  return useQuery({
    queryKey: devicesKeys.bySenior(seniorId!),
    queryFn: () => devicesService.getSeniorDevices(seniorId!),
    enabled: Boolean(seniorId),
    refetchInterval,
  });
};

