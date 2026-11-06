import { expect, type Page } from '@playwright/test'
import { e2eEnv } from '../config/env'

export interface Credentials {
  identifier: string
  password: string
}

export const login = async (page: Page, credentials: Credentials = e2eEnv.user): Promise<void> => {
  await page.goto('/login')
  await page.getByLabel('E-mail lub numer telefonu').fill(credentials.identifier)
  await page.getByLabel('Hasło', { exact: true }).fill(credentials.password)
  await page.getByRole('button', { name: 'Zaloguj się' }).click()
  await expect(page).not.toHaveURL(/\/login/)
}
