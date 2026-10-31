import { env } from '../config/env';
import { contactsApi } from '../api/contacts.api';
import { contactsMockService } from '../mocks/services/contacts.mock';
import type { ContactDto, ContactSettingsDto, SaveContactRequest, SaveContactSettingsRequest } from '../types/contacts.types';
import type { PageDto } from '../types/care.types';

export const contactsService = {
  getContacts: (seniorId: string, search?: string, isActive: boolean = true, sort: 'displayName' | '-createdAt' = 'displayName', cursor?: string, limit?: number): Promise<PageDto<ContactDto>> => {
    return env.USE_MOCKS ? contactsMockService.getContacts(seniorId, search, isActive, sort, cursor, limit) : contactsApi.getContacts(seniorId, search, isActive, sort, cursor, limit);
  },

  createContact: (seniorId: string, data: SaveContactRequest): Promise<ContactDto> => {
    return env.USE_MOCKS ? contactsMockService.createContact(seniorId, data) : contactsApi.createContact(seniorId, data);
  },

  updateContact: (seniorId: string, contactId: string, data: SaveContactRequest, etag: string | number): Promise<ContactDto> => {
    return env.USE_MOCKS
      ? contactsMockService.updateContact(seniorId, contactId, data, etag)
      : contactsApi.updateContact(seniorId, contactId, data, etag);
  },

  deleteContact: (seniorId: string, contactId: string, etag: string | number): Promise<void> => {
    return env.USE_MOCKS
      ? contactsMockService.deleteContact(seniorId, contactId, etag)
      : contactsApi.deleteContact(seniorId, contactId, etag);
  },

  getContactSettings: (seniorId: string): Promise<ContactSettingsDto> => {
    return env.USE_MOCKS
      ? contactsMockService.getContactSettings(seniorId)
      : contactsApi.getContactSettings(seniorId);
  },

  updateContactSettings: (seniorId: string, data: SaveContactSettingsRequest, etag: string | number): Promise<ContactSettingsDto> => {
    return env.USE_MOCKS
      ? contactsMockService.updateContactSettings(seniorId, data, etag)
      : contactsApi.updateContactSettings(seniorId, data, etag);
  }
};
