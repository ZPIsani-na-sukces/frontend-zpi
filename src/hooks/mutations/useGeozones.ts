import { useMutation, useQueryClient } from '@tanstack/react-query';
import { geozonesService } from '../../services/geozones.service';
import { geozonesKeys } from '../queries/useGeozones';
import toast from 'react-hot-toast';
import type { SaveHomeAddressRequest, SaveGeoZoneRequest, DetectAddressRequest } from '../../types/geozones.types';

export const useUpdateHomeAddress = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      seniorId,
      data,
      etag
    }: {
      seniorId: string;
      data: SaveHomeAddressRequest;
      etag?: string | number;
    }) => geozonesService.updateHomeAddress(seniorId, data, etag),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: geozonesKeys.homeAddress(variables.seniorId) });
      toast.success('Zaktualizowano adres domowy');
    },
    onError: () => {
      toast.error('Nie udało się zaktualizować adresu');
    }
  });
};

export const useDetectAddress = () => {
  return useMutation({
    mutationFn: ({ seniorId, data }: { seniorId: string; data: DetectAddressRequest }) => 
      geozonesService.detectAddress(seniorId, data)
  });
};

export const useCreateGeozone = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ seniorId, data }: { seniorId: string; data: SaveGeoZoneRequest }) => 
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
    mutationFn: ({
      seniorId,
      zoneId,
      data,
      etag
    }: {
      seniorId: string;
      zoneId: string;
      data: SaveGeoZoneRequest;
      etag: string | number;
    }) => geozonesService.updateGeozone(seniorId, zoneId, data, etag),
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
    mutationFn: ({
      seniorId,
      zoneId,
      etag
    }: {
      seniorId: string;
      zoneId: string;
      etag: string | number;
    }) => geozonesService.deleteGeozone(seniorId, zoneId, etag),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: geozonesKeys.lists() });
      toast.success('Usunięto strefę');
    },
    onError: () => {
      toast.error('Nie udało się usunąć strefy');
    }
  });
};
