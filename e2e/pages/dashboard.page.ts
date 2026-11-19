import { expect, type Locator, type Page } from '@playwright/test'
import { openFromSidebar } from '../support/navigation'

export class DashboardPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await openFromSidebar(this.page, 'Pulpit')
    await expect(this.page.getByRole('heading', { name: 'Pulpit', level: 1 })).toBeVisible()
  }

  taskRow(title: string): Locator {
    return this.page.getByRole('row').filter({ hasText: title })
  }
}
