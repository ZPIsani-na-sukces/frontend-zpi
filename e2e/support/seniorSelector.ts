import { expect, type Locator, type Page } from '@playwright/test'

export const activeSeniorSelectorButton = (page: Page, seniorName: string): Locator =>
  page.getByRole('button', { name: new RegExp(`${seniorName}.*Kliknij, aby zmienić`) })

export const selectSeniorFromSidebar = async (
  page: Page,
  currentSeniorName: string,
  targetSeniorName: string,
): Promise<void> => {
  await activeSeniorSelectorButton(page, currentSeniorName).click()
  const listbox = page.getByRole('listbox')
  await expect(listbox).toBeVisible()
  await page.getByLabel('Szukaj podopiecznego').fill(targetSeniorName)
  await listbox.getByRole('option', { name: new RegExp(targetSeniorName) }).click()
  await expect(activeSeniorSelectorButton(page, targetSeniorName)).toBeVisible()
}
