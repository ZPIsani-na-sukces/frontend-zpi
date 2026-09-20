import { apiClient } from './client';
import type { ContactDto, SaveContactRequest } from '../types/contacts.types';
import type { PageDto } from '../types/care.types';

export const contactsApi = {
  getContacts: (seniorId: string, search?: string, isActive: boolean = true, sort: 'displayName' | '-createdAt' = 'displayName'): Promise<PageDto<ContactDto>> => {
    return apiClient.get<PageDto<ContactDto>>(`/seniors/${seniorId}/contacts`, { search, isActive, sort });
  },

  getContact: (seniorId: string, contactId: string): Promise<ContactDto> => {
    return apiClient.get<ContactDto>(`/seniors/${seniorId}/contacts/${contactId}`);
  },

  createContact: (seniorId: string, data: SaveContactRequest): Promise<ContactDto> => {
    return apiClient.post<ContactDto, SaveContactRequest>(`/seniors/${seniorId}/contacts`, data);
  },

  updateContact: (seniorId: string, contactId: string, data: SaveContactRequest): Promise<ContactDto> => {
    return apiClient.put<ContactDto, SaveContactRequest>(`/seniors/${seniorId}/contacts/${contactId}`, data);
  },

  deleteContact: (seniorId: string, contactId: string): Promise<void> => {
    return apiClient.delete(`/seniors/${seniorId}/contacts/${contactId}`);
  }
};
