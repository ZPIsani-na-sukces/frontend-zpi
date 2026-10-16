import { useQuery } from '@tanstack/react-query';
import { geozonesService } from '../../services/geozones.service';

export const geozonesKeys = {
  all: ['geozones'] as const,
  homeAddress: (seniorId: string) => [...geozonesKeys.all, 'homeAddress', seniorId] as const,
  latestLocation: (seniorId: string) => [...geozonesKeys.all, 'latestLocation', seniorId] as const,
  lists: () => [...geozonesKeys.all, 'list'] as const,
  list: (seniorId: string, isActive?: boolean) => [...geozonesKeys.lists(), seniorId, isActive] as const,
  details: () => [...geozonesKeys.all, 'detail'] as const,
  detail: (seniorId: string, zoneId: string) => [...geozonesKeys.details(), seniorId, zoneId] as const,
};

export const useHomeAddress = (seniorId: string | undefined) => {
  return useQuery({
    queryKey: geozonesKeys.homeAddress(seniorId!),
    queryFn: () => geozonesService.getHomeAddress(seniorId!),
    enabled: !!seniorId,
  });
};

export const useLatestLocation = (seniorId: string | undefined, refetchInterval: number = 10000) => {
  return useQuery({
    queryKey: geozonesKeys.latestLocation(seniorId!),
    queryFn: () => geozonesService.getLatestLocation(seniorId!),
    enabled: !!seniorId,
    refetchInterval,
  });
};

export const useGeozones = (seniorId: string | undefined, isActive?: boolean) => {
  return useQuery({
    queryKey: geozonesKeys.list(seniorId!, isActive),
    queryFn: () => geozonesService.getGeozones(seniorId!, isActive),
    enabled: !!seniorId,
  });
};

export const useGeozone = (seniorId: string | undefined, zoneId: string | undefined) => {
  return useQuery({
    queryKey: geozonesKeys.detail(seniorId!, zoneId!),
    queryFn: () => geozonesService.getGeozone(seniorId!, zoneId!),
    enabled: !!seniorId && !!zoneId,
  });
};
