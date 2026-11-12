import { uniqueName } from '../support/unique'

export interface ProfilePersonalData {
  firstName: string
  lastName: string
}

export interface ProfileValidationMessages {
  requiredFirstName: string
  requiredLastName: string
  invalidPhoneNumber: string
  invalidEmail: string
}

export const buildProfilePersonalData = (
  overrides: Partial<ProfilePersonalData> = {},
): ProfilePersonalData => ({
  firstName: uniqueName('Anna'),
  lastName: uniqueName('Nowak'),
  ...overrides,
})

export const profileValidationMessages: ProfileValidationMessages = {
  requiredFirstName: 'Imię jest wymagane',
  requiredLastName: 'Nazwisko jest wymagane',
  invalidPhoneNumber: 'Podaj numer telefonu z kodem kraju (np. +48123456789)',
  invalidEmail: 'Podaj poprawny adres e-mail',
}
