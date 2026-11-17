import { expect, type APIRequestContext } from '@playwright/test'
import { e2eEnv } from '../config/env'

const DEFAULT_SENIOR_ID = '019a0000-0000-7000-8000-000000000010'
const UNPAIRED_SENIOR_ID = '019a0000-0000-7000-8000-000000000012'
const DEFAULT_DEVICE_ID = '019a0000-0000-7000-8000-000000000050'
const SEED_PASSWORD = 'Password123!'

interface LoginResponse {
  accessToken: string
}

interface CareInvitationResponse {
  code: string
}

interface CaretakersPageResponse {
  items: { relationshipId: string }[]
}

const loginSenior = async (
  request: APIRequestContext,
  identifier: string,
): Promise<string> => {
  const response = await request.post(`${e2eEnv.apiUrl}/auth/login`, {
    data: {
      identifier,
      password: SEED_PASSWORD,
      clientType: 'mobile',
    },
  })
  expect(response.ok()).toBeTruthy()
  const body = (await response.json()) as LoginResponse
  return body.accessToken
}

export const ensureOpenSosIncident = async (
  request: APIRequestContext,
): Promise<void> => {
  const token = await loginSenior(request, 'senior@example.com')
  const response = await request.post(
    `${e2eEnv.apiUrl}/seniors/${DEFAULT_SENIOR_ID}/sos-incidents`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data: {
        deviceId: DEFAULT_DEVICE_ID,
        triggeredAt: new Date().toISOString(),
        position: {
          coordinates: {
            latitude: 51.107883,
            longitude: 17.038538,
          },
          accuracyMeters: 5,
          speedMps: 0,
          capturedAt: new Date().toISOString(),
        },
      },
    },
  )
  expect(response.ok()).toBeTruthy()
}

export const createSeniorInvitationCode = async (
  request: APIRequestContext,
): Promise<string> => {
  const token = await loginSenior(request, 'senior3@example.com')
  const headers = {
    Authorization: `Bearer ${token}`,
  }

  const caretakersResponse = await request.get(
    `${e2eEnv.apiUrl}/seniors/${UNPAIRED_SENIOR_ID}/caretakers`,
    { headers },
  )
  expect(caretakersResponse.ok()).toBeTruthy()
  const caretakers = (await caretakersResponse.json()) as CaretakersPageResponse

  for (const item of caretakers.items) {
    const deleteResponse = await request.delete(
      `${e2eEnv.apiUrl}/care-relationships/${item.relationshipId}`,
      { headers },
    )
    expect(deleteResponse.ok()).toBeTruthy()
  }

  const invitationResponse = await request.post(
    `${e2eEnv.apiUrl}/care-invitations`,
    { headers },
  )
  expect(invitationResponse.ok()).toBeTruthy()
  const invitation = (await invitationResponse.json()) as CareInvitationResponse
  return invitation.code
}
