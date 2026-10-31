import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { contactsService } from '../../services/contacts.service';

export const contactsKeys = {
  all: ['contacts'] as const,
  lists: () => [...contactsKeys.all, 'list'] as const,
  list: (seniorId: string, search?: string, isActive?: boolean, sort?: string, limit?: number) => [...contactsKeys.lists(), seniorId, search, isActive, sort, limit] as const,
  settings: (seniorId: string) => [...contactsKeys.all, 'settings', seniorId] as const,
};

export const useContacts = (seniorId: string | undefined, search?: string, isActive: boolean = true, sort: 'displayName' | '-createdAt' = 'displayName', limit: number = 5) => {
  return useInfiniteQuery({
    queryKey: contactsKeys.list(seniorId!, search, isActive, sort, limit),
    queryFn: ({ pageParam }) => contactsService.getContacts(seniorId!, search, isActive, sort, pageParam as string | undefined, limit),
    getNextPageParam: (lastPage) => lastPage.nextCursor || undefined,
    initialPageParam: undefined as string | undefined,
    enabled: !!seniorId,
  });
};

export const useContactSettings = (seniorId: string | undefined) => {
  return useQuery({
    queryKey: contactsKeys.settings(seniorId!),
    queryFn: () => contactsService.getContactSettings(seniorId!),
    enabled: !!seniorId,
  });
};
