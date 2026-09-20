import { useQuery } from '@tanstack/react-query';
import { safetyService } from '../../services/safety.service';
import { type UUID } from '../../types/care.types';

export const safetyKeys = {
  all: ['safety'] as const,
  geozones: (seniorId: UUID | null) => [...safetyKeys.all, 'geozones', seniorId] as const,
};

export const useGeozones = (seniorId: UUID | null) => {
  return useQuery({
    queryKey: safetyKeys.geozones(seniorId),
    queryFn: () => {
      if (!seniorId) throw new Error('seniorId is required');
      return safetyService.getGeozones(seniorId);
    },
    enabled: !!seniorId, 
  });
};
