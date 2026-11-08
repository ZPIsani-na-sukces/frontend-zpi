import type { Locator, Page } from '@playwright/test'

export const getDialog = (page: Page, title: string): Locator =>
  page.getByRole('dialog').filter({ has: page.getByRole('heading', { name: title }) })
  page.getByRole('dialog').filter({ has: page.getByRole('heading', { name: title, exact: true }) })

export const confirmDialog = async (page: Page, title: string, confirmText: string): Promise<void> => {
  await getDialog(page, title).getByRole('button', { name: confirmText }).click()
}

export const closeDialog = async (dialog: Locator): Promise<void> => {
  await dialog.getByLabel('Zamknij').click()
}
