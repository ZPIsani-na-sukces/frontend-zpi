import { useMutation, useQueryClient } from '@tanstack/react-query';
import { geozonesService } from '../../services/geozones.service';
import { geozonesKeys } from '../queries/useGeozones';
import toast from 'react-hot-toast';

export const useUpdateHomeAddress = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ seniorId, data }: { seniorId: string; data: any }) => 
      geozonesService.updateHomeAddress(seniorId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: geozonesKeys.homeAddress(variables.seniorId) });
      toast.success('Zaktualizowano adres domowy');
    },
    onError: () => {
      toast.error('Nie udało się zaktualizować adresu');
    }
  });
};

export const useCreateGeozone = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ seniorId, data }: { seniorId: string; data: any }) => 
      geozonesService.createGeozone(seniorId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: geozonesKeys.lists() });
      toast.success('Dodano strefę');
    },
    onError: () => {
      toast.error('Nie udało się dodać strefy');
    }
  });
};

export const useUpdateGeozone = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ seniorId, zoneId, data }: { seniorId: string; zoneId: string; data: any }) => 
      geozonesService.updateGeozone(seniorId, zoneId, data),
    onSuccess: (_, { seniorId, zoneId }) => {
      queryClient.invalidateQueries({ queryKey: geozonesKeys.lists() });
      queryClient.invalidateQueries({ queryKey: geozonesKeys.detail(seniorId, zoneId) });
      toast.success('Zaktualizowano strefę');
    },
    onError: () => {
      toast.error('Nie udało się zaktualizować strefy');
    }
  });
};

export const useDeleteGeozone = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ seniorId, zoneId }: { seniorId: string; zoneId: string }) => 
      geozonesService.deleteGeozone(seniorId, zoneId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: geozonesKeys.lists() });
      toast.success('Usunięto strefę');
    },
    onError: () => {
      toast.error('Nie udało się usunąć strefy');
    }
  });
};
