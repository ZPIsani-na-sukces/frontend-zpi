import type { ContactDto, ContactSettingsDto, SaveContactRequest, SaveContactSettingsRequest } from '../../types/contacts.types';
import type { PageDto } from '../../types/care.types';
import { mockContacts, setMockContacts, mockContactSettings, setMockContactSettings } from '../data/contacts.mock';
import { mockCurrentUser } from '../data/care.mock';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const contactsMockService = {
  getContacts: async (seniorId: string, search?: string, isActive: boolean = true, sort: 'displayName' | '-createdAt' = 'displayName', cursor?: string, limit: number = 5): Promise<PageDto<ContactDto>> => {
    await delay(500);
    let filtered = mockContacts.filter(c => c.seniorId === seniorId && c.isActive === isActive);
    
    if (search) {
      const s = search.toLowerCase();
      filtered = filtered.filter(c => c.displayName.toLowerCase().includes(s));
    }

    filtered.sort((a, b) => {
      if (sort === '-createdAt') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      return a.displayName.localeCompare(b.displayName);
    });

    let startIndex = 0;
    if (cursor) {
      startIndex = parseInt(cursor, 10);
    }
    const pageItems = filtered.slice(startIndex, startIndex + limit);
    const hasMore = startIndex + limit < filtered.length;

    return {
      items: pageItems,
      nextCursor: hasMore ? (startIndex + limit).toString() : null
    };
  },

  createContact: async (seniorId: string, data: SaveContactRequest): Promise<ContactDto> => {
    await delay(500);
    const newContact: ContactDto = {
      ...data,
      contactId: `contact-${Date.now()}`,
      seniorId,
      createdBy: mockCurrentUser,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      version: 1
    };
    setMockContacts([...mockContacts, newContact]);
    return newContact;
  },

  updateContact: async (seniorId: string, contactId: string, data: SaveContactRequest, _etag?: string | number): Promise<ContactDto> => {
    await delay(500);
    const index = mockContacts.findIndex(c => c.seniorId === seniorId && c.contactId === contactId);
    if (index === -1) throw new Error('Contact not found');
    
    const updatedContact: ContactDto = {
      ...mockContacts[index],
      ...data,
      updatedAt: new Date().toISOString(),
      version: mockContacts[index].version + 1
    };
    
    const newContacts = [...mockContacts];
    newContacts[index] = updatedContact;
    setMockContacts(newContacts);
    
    return updatedContact;
  },

  deleteContact: async (seniorId: string, contactId: string, _etag?: string | number): Promise<void> => {
    await delay(500);
    const index = mockContacts.findIndex(c => c.seniorId === seniorId && c.contactId === contactId);
    if (index === -1) throw new Error('Contact not found');
    
    const updatedContact = { ...mockContacts[index], isActive: false, updatedAt: new Date().toISOString(), version: mockContacts[index].version + 1 };
    const newContacts = [...mockContacts];
    newContacts[index] = updatedContact;
    setMockContacts(newContacts);
  },

  getContactSettings: async (seniorId: string): Promise<ContactSettingsDto> => {
    await delay(300);
    const existing = mockContactSettings[seniorId];
    if (existing) {
      return existing;
    }
    const created: ContactSettingsDto = {
      seniorId,
      seniorEditingLocked: false,
      version: 1,
    };
    setMockContactSettings(seniorId, created);
    return created;
  },

  updateContactSettings: async (seniorId: string, data: SaveContactSettingsRequest, _etag?: string | number): Promise<ContactSettingsDto> => {
    await delay(300);
    const current = mockContactSettings[seniorId] ?? {
      seniorId,
      seniorEditingLocked: false,
      version: 1,
    };
    const updated: ContactSettingsDto = {
      ...current,
      seniorEditingLocked: data.seniorEditingLocked,
      version: current.version + 1,
    };
    setMockContactSettings(seniorId, updated);
    return updated;
  }
};
