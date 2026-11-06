import { expect, type Locator, type Page } from '@playwright/test'
import type { ContactFormData } from '../data/contacts.data'
import { confirmDialog, getDialog } from '../support/dialog'
import { openFromSidebar } from '../support/navigation'

const CREATE_TITLE = 'Dodaj nowy kontakt'
const EDIT_TITLE = 'Edytuj kontakt'
const DELETE_TITLE = 'Usuń kontakt'

export class ContactsPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await openFromSidebar(this.page, 'Kontakty')
    await expect(this.page.getByRole('heading', { name: 'Kontakty seniora' })).toBeVisible()
  }

  row(displayName: string): Locator {
    return this.page.getByRole('row').filter({ hasText: displayName })
  }

  async create(contact: ContactFormData): Promise<void> {
    await this.page.getByRole('button', { name: 'Dodaj kontakt' }).click()
    await this.fillAndSave(CREATE_TITLE, contact)
  }

  async edit(displayName: string, contact: ContactFormData): Promise<void> {
    await this.row(displayName).getByRole('button', { name: 'Edytuj' }).click()
    await this.fillAndSave(EDIT_TITLE, contact)
  }

  async remove(displayName: string): Promise<void> {
    await this.row(displayName).getByRole('button', { name: 'Usuń' }).click()
    await confirmDialog(this.page, DELETE_TITLE, 'Usuń')
    await expect(getDialog(this.page, DELETE_TITLE)).toBeHidden()
  }

  private async fillAndSave(title: string, contact: ContactFormData): Promise<void> {
    const dialog = getDialog(this.page, title)
    await dialog.getByLabel('Nazwa wyświetlana').fill(contact.displayName)
    await dialog.getByLabel('Imię').fill(contact.firstName)
    await dialog.getByLabel('Nazwisko').fill(contact.lastName)
    await dialog.getByLabel('Numer telefonu').fill(contact.phoneNumber)
    await dialog.getByLabel('Relacja').fill(contact.relationshipLabel)
    await dialog.getByRole('button', { name: 'Zapisz' }).click()
    await expect(dialog).toBeHidden()
  }
}
