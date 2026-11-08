import { expect, test } from '@playwright/test'
import { buildMedicalRecord } from '../data/medicalRecords.data'
import { MedicalRecordsPage } from '../pages/medicalRecords.page'
import { login } from '../support/auth'

test.describe('Historia medyczna', () => {
  test('tworzy, edytuje i usuwa dokument medyczny', async ({ page }) => {
    await login(page)

    const medicalRecordsPage = new MedicalRecordsPage(page)
    await medicalRecordsPage.open()

    const record = buildMedicalRecord()
    await medicalRecordsPage.create(record)
    await expect(medicalRecordsPage.row(record.title)).toContainText(record.recordType)

    const updated = buildMedicalRecord({ recordType: 'Konsultacja', description: 'Zaktualizowany opis' })
    await medicalRecordsPage.edit(record.title, updated)
    await expect(medicalRecordsPage.row(record.title)).toHaveCount(0)
    await expect(medicalRecordsPage.row(updated.title)).toContainText(updated.recordType)

    await medicalRecordsPage.remove(updated.title)
    await expect(medicalRecordsPage.row(updated.title)).toHaveCount(0)
  })
})
