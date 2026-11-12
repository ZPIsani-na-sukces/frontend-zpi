import { expect, type Locator, type Page } from '@playwright/test'
import type { ProfilePersonalData } from '../data/profile.data'
import { getDialog } from '../support/dialog'
import { openFromSidebar } from '../support/navigation'

const DELETE_ACCOUNT_TITLE = 'Usuń konto'

export class ProfilePage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await openFromSidebar(this.page, 'Konto i bezpieczeństwo')
    await expect(this.page.getByRole('heading', { name: 'Konto i bezpieczeństwo', level: 1 })).toBeVisible()
  }

  firstNameInput(): Locator {
    return this.page.getByLabel(/^Imię/)
  }

  lastNameInput(): Locator {
    return this.page.getByLabel(/^Nazwisko/)
  }

  phoneNumberInput(): Locator {
    return this.page.getByLabel(/^Numer telefonu/)
  }

  emailInput(): Locator {
    return this.page.getByLabel(/^Adres e-mail/)
  }

  savePersonalDataButton(): Locator {
    return this.page.getByRole('button', { name: 'Zapisz zmiany' })
  }

  deleteAccountModal(): Locator {
    return getDialog(this.page, DELETE_ACCOUNT_TITLE)
  }

  async getPersonalData(): Promise<ProfilePersonalData> {
    return {
      firstName: await this.firstNameInput().inputValue(),
      lastName: await this.lastNameInput().inputValue(),
    }
  }

  async fillPersonalData(data: ProfilePersonalData): Promise<void> {
    await this.firstNameInput().fill(data.firstName)
    await this.lastNameInput().fill(data.lastName)
  }

  async updatePersonalData(data: ProfilePersonalData): Promise<void> {
    await this.fillPersonalData(data)
    await this.savePersonalDataButton().click()
    await expect(this.savePersonalDataButton()).toBeDisabled()
  }

  async openDeleteAccountModal(): Promise<void> {
    await this.page.getByRole('button', { name: 'Usuń konto' }).click()
    await expect(this.deleteAccountModal()).toBeVisible()
  }

  async cancelDeleteAccountModal(): Promise<void> {
    await this.deleteAccountModal().getByRole('button', { name: 'Anuluj' }).click()
    await expect(this.deleteAccountModal()).toBeHidden()
  }
}
