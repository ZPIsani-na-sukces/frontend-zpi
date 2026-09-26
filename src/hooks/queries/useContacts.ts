import { useQuery } from '@tanstack/react-query';
import { contactsService } from '../../services/contacts.service';

export const contactsKeys = {
  all: ['contacts'] as const,
  lists: () => [...contactsKeys.all, 'list'] as const,
  list: (seniorId: string, search?: string, isActive?: boolean, sort?: string) => [...contactsKeys.lists(), seniorId, search, isActive, sort] as const,
};

export const useContacts = (seniorId: string | undefined, search?: string, isActive: boolean = true, sort: 'displayName' | '-createdAt' = 'displayName') => {
  return useQuery({
    queryKey: contactsKeys.list(seniorId!, search, isActive, sort),
    queryFn: () => contactsService.getContacts(seniorId!, search, isActive, sort),
    enabled: !!seniorId,
  });
};

