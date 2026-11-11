import { uniqueName, uniqueSuffix } from '../support/unique'

export interface GeozoneFormData {
  name: string
  radiusMeters: number
  smsOnExitEnabled?: boolean
  isActive?: boolean
}

export interface HomeAddressFormData {
  street: string
  buildingNumber: string
  apartmentNumber: string
  postalCode: string
  city: string
}

export const buildGeozone = (overrides: Partial<GeozoneFormData> = {}): GeozoneFormData => ({
  name: uniqueName('E2E Strefa'),
  radiusMeters: 350,
  smsOnExitEnabled: true,
  ...overrides,
})

export const buildHomeAddress = (overrides: Partial<HomeAddressFormData> = {}): HomeAddressFormData => {
  const suffix = uniqueSuffix().slice(-3)

  return {
    street: uniqueName('E2E Ulica'),
    buildingNumber: suffix,
    apartmentNumber: '12',
    postalCode: '50-100',
    city: 'Wrocław',
    ...overrides,
  }
}

export const formatHomeAddress = (address: HomeAddressFormData): string => {
  const building = address.apartmentNumber
    ? `${address.buildingNumber}/${address.apartmentNumber}`
    : address.buildingNumber

  return `${address.street} ${building}, ${address.postalCode} ${address.city}, PL`
}
