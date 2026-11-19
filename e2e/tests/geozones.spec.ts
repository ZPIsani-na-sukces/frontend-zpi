import { expect, test } from '@playwright/test'
import { buildGeozone, buildHomeAddress, formatHomeAddress } from '../data/geozones.data'
import { GeozonesPage } from '../pages/geozones.page'
import { login } from '../support/auth'

test.describe('Geostrefy', () => {
  //KFO1
  test('tworzy, edytuje i usuwa geostrefę', async ({ page }) => {
    await login(page)

    const geozonesPage = new GeozonesPage(page)
    await geozonesPage.open()

    const geozone = buildGeozone({ radiusMeters: 350, smsOnExitEnabled: true })
    await geozonesPage.create(geozone)
    await expect(geozonesPage.row(geozone.name)).toContainText(`Promień: ${geozone.radiusMeters} m`)
    await expect(geozonesPage.row(geozone.name)).toContainText('SMS przy wejściu i wyjściu')

    const updated = buildGeozone({
      radiusMeters: 750,
      smsOnExitEnabled: false,
      isActive: false,
    })
    await geozonesPage.edit(geozone.name, updated)
    await expect(geozonesPage.row(geozone.name)).toHaveCount(0)
    await expect(geozonesPage.row(updated.name)).toContainText(`Promień: ${updated.radiusMeters} m`)
    await expect(geozonesPage.row(updated.name)).toContainText('Nieaktywna')

    await geozonesPage.remove(updated.name)
    await expect(geozonesPage.row(updated.name)).toHaveCount(0)
  })

  //KFO8
  test('zapisuje i aktualizuje adres domowy', async ({ page }) => {
    await login(page)

    const geozonesPage = new GeozonesPage(page)
    await geozonesPage.open()

    const initialAddress = buildHomeAddress()
    await geozonesPage.openHomeAddressTab()
    await geozonesPage.saveHomeAddress(initialAddress)

    await geozonesPage.openGeozonesTab()
    await expect(page.getByText(formatHomeAddress(initialAddress))).toBeVisible()

    const updatedAddress = buildHomeAddress({
      apartmentNumber: '24',
      postalCode: '00-001',
      city: 'Warszawa',
    })
    await geozonesPage.openHomeAddressTab()
    await geozonesPage.saveHomeAddress(updatedAddress)

    await geozonesPage.openGeozonesTab()
    await expect(page.getByText(formatHomeAddress(updatedAddress))).toBeVisible()
  })
})
