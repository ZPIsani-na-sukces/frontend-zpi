import type { Page } from '@playwright/test'

export type SidebarLabel =
  | 'Pulpit'
  | 'Podopieczni'
  | 'Powiadomienia'
  | 'Zadania'
  | 'Geostrefy'
  | 'Kontakty'
  | 'Historia medyczna'
  | 'Konto i bezpieczeństwo'

export const openFromSidebar = async (page: Page, label: SidebarLabel): Promise<void> => {
  await page.getByRole('link', { name: label, exact: true }).click()
}
