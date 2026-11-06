import { uniqueName, uniqueSuffix } from '../support/unique'

export interface ContactFormData {
  displayName: string
  firstName: string
  lastName: string
  phoneNumber: string
  relationshipLabel: string
}

const randomPhoneNumber = (): string => `+48${uniqueSuffix().slice(-9)}`

export const buildContact = (overrides: Partial<ContactFormData> = {}): ContactFormData => ({
  displayName: uniqueName('E2E Kontakt'),
  firstName: 'Jan',
  lastName: 'Testowy',
  phoneNumber: randomPhoneNumber(),
  relationshipLabel: 'Syn',
  ...overrides,
})
