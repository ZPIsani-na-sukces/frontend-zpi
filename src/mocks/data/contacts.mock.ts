import type { ContactDto, ContactSettingsDto } from '../../types/contacts.types';
import { mockCurrentUser } from './care.mock';

export let mockContacts: ContactDto[] = [
  {
    contactId: 'contact-1',
    seniorId: 'sen-1',
    displayName: 'Jan Kowalski (Syn)',
    firstName: 'Jan',
    lastName: 'Kowalski',
    relationshipLabel: 'Syn',
    phoneNumber: '+48123456789',
    isActive: true,
    createdBy: mockCurrentUser,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    version: 1
  },
  {
    contactId: 'contact-2',
    seniorId: 'sen-1',
    displayName: 'Anna Nowak',
    firstName: 'Anna',
    lastName: 'Nowak',
    relationshipLabel: 'Sąsiadka',
    phoneNumber: '+48987654321',
    isActive: true,
    createdBy: mockCurrentUser,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    version: 1
  }
];

for (let i = 3; i <= 30; i++) {
  mockContacts.push({
    contactId: `contact-${i}`,
    seniorId: 'sen-1',
    displayName: `Kontakt ${i}`,
    firstName: `Imię ${i}`,
    lastName: `Nazwisko ${i}`,
    relationshipLabel: 'Znajomy',
    phoneNumber: `+481234567${(i%100).toString().padStart(2, '0')}`,
    isActive: true,
    createdBy: mockCurrentUser,
    createdAt: new Date(Date.now() - i * 1000000).toISOString(),
    updatedAt: new Date(Date.now() - i * 1000000).toISOString(),
    version: 1
  });
}

export const setMockContacts = (contacts: ContactDto[]) => {
  mockContacts = contacts;
};

export let mockContactSettings: Record<string, ContactSettingsDto> = {
  'sen-1': {
    seniorId: 'sen-1',
    seniorEditingLocked: false,
    version: 1,
  },
};

export const setMockContactSettings = (seniorId: string, settings: ContactSettingsDto) => {
  mockContactSettings = {
    ...mockContactSettings,
    [seniorId]: settings,
  };
};
