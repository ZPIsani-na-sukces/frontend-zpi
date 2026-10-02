import type { UUID, Instant } from './care.types';

export interface CoordinatesDto {
  latitude: number;
  longitude: number;
}

export interface SaveHomeAddressRequest {
  countryCode: string;
  postalCode: string;
  city: string;
  street: string | null;
  buildingNumber: string;
  apartmentNumber: string | null;
  coordinates: CoordinatesDto;
}

export interface HomeAddressDto extends SaveHomeAddressRequest {
  seniorId: UUID;
  formattedAddress: string;
  updatedAt: Instant;
  version: number;
}

export interface SaveGeoZoneRequest {
  name: string;
  center: CoordinatesDto;
  radiusMeters: number;
  isActive: boolean;
  smsOnExitEnabled: boolean;
}

export interface GeoZoneDto extends SaveGeoZoneRequest {
  zoneId: UUID;
  seniorId: UUID;
  createdAt: Instant;
  updatedAt: Instant;
  version: number;
}
