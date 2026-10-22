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
    meta: {
      successMessage: 'Dodano kontakt',
      errorMessage: 'Nie udało się dodać kontaktu',
    },
  });
};

export const useUpdateContact = (seniorId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ contactId, data, etag }: { contactId: string; data: SaveContactRequest; etag: string | number }) => 
      contactsService.updateContact(seniorId, contactId, data, etag),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: contactsKeys.lists() });
    },
    meta: {
      successMessage: 'Zaktualizowano kontakt',
      errorMessage: 'Nie udało się zaktualizować kontaktu',
    },
  });
};

export const useDeleteContact = (seniorId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ contactId, etag }: { contactId: string; etag: string | number }) =>
      contactsService.deleteContact(seniorId, contactId, etag),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: contactsKeys.lists() });
    },
    meta: {
      successMessage: 'Usunięto kontakt',
      errorMessage: 'Nie udało się usunąć kontaktu',
    },
  });
};
