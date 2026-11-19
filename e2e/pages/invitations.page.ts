import { expect, type Locator, type Page } from '@playwright/test'
import { confirmDialog, getDialog } from '../support/dialog'
import { openFromSidebar } from '../support/navigation'

const PREVIEW_DIALOG_TITLE = 'Potwierdź połączenie'
const REMOVE_DIALOG_TITLE = 'Usuń połączenie z podopiecznym'

export class InvitationsPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await openFromSidebar(this.page, 'Podopieczni')
    await expect(this.page.getByRole('heading', { name: 'Podopieczni', level: 1 })).toBeVisible()
  }

  row(seniorName: string): Locator {
    return this.page.getByRole('listitem').filter({ hasText: seniorName })
  }

  generatedCode(): Locator {
    return this.page.getByLabel('Wygenerowany kod zaproszenia')
  }

  copiedCodeButton(): Locator {
    return this.page.getByRole('button', { name: 'Skopiowano kod zaproszenia' })
  }

  alert(): Locator {
    return this.page.getByRole('alert')
  }

  previewDialog(): Locator {
    return getDialog(this.page, PREVIEW_DIALOG_TITLE)
  }

  async generateCode(): Promise<string> {
    await this.page.getByRole('tab', { name: 'Wygeneruj kod' }).click()
    await this.page.getByRole('button', { name: 'Wygeneruj kod zaproszenia' }).click()
    await expect(this.generatedCode()).toHaveText(/^\d{3} \d{3}$/)
    const rawText = await this.generatedCode().innerText()
    return rawText.replace(/\s+/g, '')
  }

  async copyGeneratedCode(): Promise<void> {
    await this.page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
    await this.page.getByRole('button', { name: 'Kopiuj kod zaproszenia' }).click()
  }

  async checkCode(code: string): Promise<void> {
    await this.page.getByRole('tab', { name: 'Wpisz kod' }).click()
    await this.page.getByLabel('Kod zaproszenia (6 cyfr)').fill(code)
    await this.page.getByRole('button', { name: 'Sprawdź kod' }).click()
  }

  async acceptPreviewModal(): Promise<void> {
    const dialog = this.previewDialog()
    await expect(dialog).toBeVisible()
    await dialog.getByRole('button', { name: 'Zatwierdź połączenie' }).click()
    await expect(dialog).toBeHidden()
  }

  async removeSenior(seniorName: string): Promise<void> {
    await this.page.getByRole('button', { name: `Usuń połączenie z ${seniorName}` }).click()
    await confirmDialog(this.page, REMOVE_DIALOG_TITLE, 'Usuń połączenie')
    await expect(getDialog(this.page, REMOVE_DIALOG_TITLE)).toBeHidden()
  }
}
