import { expect, type Locator, type Page } from '@playwright/test'
import type { MedicalRecordFormData } from '../data/medicalRecords.data'
import { closeDialog, confirmDialog, getDialog } from '../support/dialog'
import { openFromSidebar } from '../support/navigation'

const CREATE_TITLE = 'Dodaj dokument medyczny'
const DELETE_TITLE = 'Usuń dokument medyczny'

export class MedicalRecordsPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await openFromSidebar(this.page, 'Historia medyczna')
    await expect(this.page.getByRole('heading', { name: 'Historia medyczna', level: 1 })).toBeVisible()
  }

  row(title: string): Locator {
    return this.page.getByRole('row').filter({ hasText: title })
  }

  async create(record: MedicalRecordFormData): Promise<void> {
    await this.page.getByRole('button', { name: 'Dodaj dokument' }).click()
    const dialog = getDialog(this.page, CREATE_TITLE)
    await this.fillForm(dialog, record)
    await dialog.getByRole('button', { name: 'Zapisz dokument' }).click()
    await expect(dialog).toBeHidden()
  }

  async edit(title: string, record: MedicalRecordFormData): Promise<void> {
    const dialog = await this.openDetails(title)
    await dialog.getByRole('button', { name: 'Edytuj' }).click()
    await this.fillForm(dialog, record)
    await dialog.getByRole('button', { name: 'Zapisz zmiany' }).click()

    const updatedDialog = getDialog(this.page, record.title)
    await expect(updatedDialog.getByRole('button', { name: 'Edytuj' })).toBeVisible()
    await closeDialog(updatedDialog)
    await expect(updatedDialog).toBeHidden()
  }

  async remove(title: string): Promise<void> {
    const dialog = await this.openDetails(title)
    await dialog.getByRole('button', { name: 'Usuń' }).click()
    await confirmDialog(this.page, DELETE_TITLE, 'Usuń')
    await expect(dialog).toBeHidden()
  }

  private async openDetails(title: string): Promise<Locator> {
    await this.row(title).click()
    const dialog = getDialog(this.page, title)
    await expect(dialog).toBeVisible()
    return dialog
  }

  private async fillForm(dialog: Locator, record: MedicalRecordFormData): Promise<void> {
    await dialog.getByLabel('Tytuł').fill(record.title)
    await dialog.getByLabel('Typ dokumentu').selectOption({ label: record.recordType })
    await dialog.getByLabel('Data dokumentu').fill(record.documentDate)
    await dialog.getByLabel('Opis').fill(record.description)
  }
}
