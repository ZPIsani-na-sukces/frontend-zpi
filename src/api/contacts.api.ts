import { apiClient, formatEtag } from './client';
import type { ContactDto, SaveContactRequest } from '../types/contacts.types';
import type { PageDto } from '../types/care.types';

export const contactsApi = {
  getContacts: (seniorId: string, search?: string, isActive: boolean = true, sort: 'displayName' | '-createdAt' = 'displayName', cursor?: string, limit?: number): Promise<PageDto<ContactDto>> => {
    return apiClient.get<PageDto<ContactDto>>(`/seniors/${seniorId}/contacts`, { search, isActive, sort, cursor, limit });
  },

  createContact: (seniorId: string, data: SaveContactRequest): Promise<ContactDto> => {
    return apiClient.post<ContactDto, SaveContactRequest>(`/seniors/${seniorId}/contacts`, data);
  },

  updateContact: (seniorId: string, contactId: string, data: SaveContactRequest, etag: string | number): Promise<ContactDto> => {
    return apiClient.put<ContactDto, SaveContactRequest>(
      `/seniors/${seniorId}/contacts/${contactId}`,
      data,
      { headers: { 'If-Match': formatEtag(etag) } }
    );
  },

  deleteContact: (seniorId: string, contactId: string, etag: string | number): Promise<void> => {
    return apiClient.delete(`/seniors/${seniorId}/contacts/${contactId}`, {
      headers: { 'If-Match': formatEtag(etag) }
    });
  }
};
