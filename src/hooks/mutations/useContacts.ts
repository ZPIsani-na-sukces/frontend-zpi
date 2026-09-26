import { useMutation, useQueryClient } from '@tanstack/react-query';
import { contactsService } from '../../services/contacts.service';
import { contactsKeys } from '../queries/useContacts';
import type { SaveContactRequest } from '../../types/contacts.types';

export const useCreateContact = (seniorId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: SaveContactRequest) => contactsService.createContact(seniorId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: contactsKeys.lists() });
    },
  });
};

export const useUpdateContact = (seniorId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ contactId, data }: { contactId: string; data: SaveContactRequest }) => 
      contactsService.updateContact(seniorId, contactId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: contactsKeys.lists() });
      queryClient.invalidateQueries({ queryKey: contactsKeys.detail(seniorId, variables.contactId) });
    },
  });
};

export const useDeleteContact = (seniorId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (contactId: string) => contactsService.deleteContact(seniorId, contactId),
    onSuccess: (_, contactId) => {
      queryClient.invalidateQueries({ queryKey: contactsKeys.lists() });
      queryClient.invalidateQueries({ queryKey: contactsKeys.detail(seniorId, contactId) });
    },
  });
};
