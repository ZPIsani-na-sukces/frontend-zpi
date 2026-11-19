import { expect, type Locator, type Page } from '@playwright/test'
import type { NotificationCategoryLabel } from '../data/notifications.data'
import { closeDialog, getDialog } from '../support/dialog'
import { openFromSidebar } from '../support/navigation'

export class NotificationsPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await openFromSidebar(this.page, 'Powiadomienia')
    await expect(
      this.page.getByRole('heading', { name: 'Powiadomienia i alerty', level: 1 }),
    ).toBeVisible()
  }

  row(text: string): Locator {
    return this.page.getByRole('row').filter({ hasText: text }).first()
  }

  async filterByCategory(category: NotificationCategoryLabel): Promise<void> {
    await this.page.getByLabel('Kategoria alertu').selectOption({ label: category })
  }

  async resetFilters(): Promise<void> {
    await this.page.getByRole('button', { name: 'Wyczyść filtry' }).click()
  }

  async openDetails(title: string): Promise<Locator> {
    await this.row(title).getByRole('button', { name: 'Szczegóły' }).click()
    const dialog = getDialog(this.page, title)
    await expect(dialog).toBeVisible()
    return dialog
  }

  async closeDetails(title: string): Promise<void> {
    const dialog = getDialog(this.page, title)
    await closeDialog(dialog)
    await expect(dialog).toBeHidden()
  }

  async acknowledgeIncident(dialog: Locator): Promise<void> {
    await dialog.getByRole('button', { name: 'Potwierdź reakcję' }).click()
    await expect(dialog.getByText('Status: W trakcie reakcji')).toBeVisible()
  }

  async resolveIncident(dialog: Locator, note: string): Promise<void> {
    await dialog.getByRole('button', { name: 'Rozwiąż incydent' }).click()
    await dialog.getByLabel('Notatka rozwiązania (opcjonalnie)').fill(note)
    await dialog.getByRole('button', { name: 'Zapisz i rozwiąż' }).click()
    await expect(dialog.getByText('Status: Rozwiązany')).toBeVisible()
  }
}
