import { env } from '../config/env';
import { contactsApi } from '../api/contacts.api';
import { contactsMockService } from '../mocks/services/contacts.mock';
import type { ContactDto, SaveContactRequest } from '../types/contacts.types';
import type { PageDto } from '../types/care.types';

export const contactsService = {
  getContacts: (seniorId: string, search?: string, isActive: boolean = true, sort: 'displayName' | '-createdAt' = 'displayName'): Promise<PageDto<ContactDto>> => {
    return env.USE_MOCKS ? contactsMockService.getContacts(seniorId, search, isActive, sort) : contactsApi.getContacts(seniorId, search, isActive, sort);
  },

  getContact: (seniorId: string, contactId: string): Promise<ContactDto> => {
    return env.USE_MOCKS ? contactsMockService.getContact(seniorId, contactId) : contactsApi.getContact(seniorId, contactId);
  },

  createContact: (seniorId: string, data: SaveContactRequest): Promise<ContactDto> => {
    return env.USE_MOCKS ? contactsMockService.createContact(seniorId, data) : contactsApi.createContact(seniorId, data);
  },

  updateContact: (seniorId: string, contactId: string, data: SaveContactRequest): Promise<ContactDto> => {
    return env.USE_MOCKS ? contactsMockService.updateContact(seniorId, contactId, data) : contactsApi.updateContact(seniorId, contactId, data);
  },

  deleteContact: (seniorId: string, contactId: string): Promise<void> => {
    return env.USE_MOCKS ? contactsMockService.deleteContact(seniorId, contactId) : contactsApi.deleteContact(seniorId, contactId);
  }
};
