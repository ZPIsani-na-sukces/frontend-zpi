import { expect, type Locator, type Page } from '@playwright/test'
import type { GeozoneFormData, HomeAddressFormData } from '../data/geozones.data'
import { confirmDialog, getDialog } from '../support/dialog'
import { openFromSidebar } from '../support/navigation'

const CREATE_TITLE = 'Konfiguracja nowej geostrefy'
const EDIT_TITLE = 'Edytuj geostrefę'
const DELETE_TITLE = 'Usuń strefę'

export class GeozonesPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await openFromSidebar(this.page, 'Geostrefy')
    await expect(this.page.getByRole('heading', { name: 'Zarządzanie geostrefami', level: 1 })).toBeVisible()
  }

  row(name: string): Locator {
    return this.page.getByRole('listitem').filter({ hasText: name })
  }

  async create(geozone: GeozoneFormData): Promise<void> {
    await this.page.getByRole('button', { name: 'Dodaj geostrefę' }).click()
    await this.fillAndSaveGeozone(CREATE_TITLE, geozone)
  }

  async edit(name: string, geozone: GeozoneFormData): Promise<void> {
    await this.row(name).getByRole('button', { name: 'Edytuj' }).click()
    await this.fillAndSaveGeozone(EDIT_TITLE, geozone)
  }

  async remove(name: string): Promise<void> {
    await this.row(name).getByRole('button', { name: 'Usuń' }).click()
    await confirmDialog(this.page, DELETE_TITLE, 'Usuń')
    await expect(getDialog(this.page, DELETE_TITLE)).toBeHidden()
  }

  async openGeozonesTab(): Promise<void> {
    await this.page.getByRole('tab', { name: 'Geostrefy' }).click()
    await expect(this.page.getByRole('heading', { name: 'Mapa i zdefiniowane strefy' })).toBeVisible()
  }

  async openHomeAddressTab(): Promise<void> {
    await this.page.getByRole('tab', { name: 'Adres domowy' }).click()
    await expect(this.page.getByRole('heading', { name: 'Adres domowy (Bezpieczny powrót)' })).toBeVisible()
  }

  async saveHomeAddress(address: HomeAddressFormData): Promise<void> {
    await this.page.getByLabel('Ulica').fill(address.street)
    await this.page.getByLabel('Nr budynku').fill(address.buildingNumber)
    await this.page.getByLabel('Nr lokalu').fill(address.apartmentNumber)
    await this.page.getByLabel('Kod pocztowy').fill(address.postalCode)
    await this.page.getByLabel('Miasto').fill(address.city)
    await this.page.getByRole('button', { name: 'Zapisz adres' }).click()
  }

  private async fillAndSaveGeozone(title: string, geozone: GeozoneFormData): Promise<void> {
    const dialog = getDialog(this.page, title)
    await dialog.getByLabel('Nazwa strefy').fill(geozone.name)
    await dialog.getByLabel('Promień strefy (w metrach)').fill(String(geozone.radiusMeters))

    if (geozone.smsOnExitEnabled !== undefined) {
      await this.setCheckbox(
        dialog,
        'Wysyłaj SMS przy wejściu do bezpiecznego obszaru i wyjściu z niego',
        geozone.smsOnExitEnabled
      )
    }

    if (geozone.isActive !== undefined) {
      await this.setCheckbox(dialog, 'Strefa aktywna', geozone.isActive)
    }

    await dialog.getByRole('button', { name: 'Zapisz' }).click()
    await expect(dialog).toBeHidden()
  }

  private async setCheckbox(container: Locator, label: string, checked: boolean): Promise<void> {
    const checkbox = container.getByLabel(label)
    if ((await checkbox.isChecked()) !== checked) {
      await container.getByText(label, { exact: true }).click()
    }
  }
}
