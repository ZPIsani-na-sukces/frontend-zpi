import { expect, test } from '@playwright/test'
import {
  buildMedicalPdfAttachment,
  buildMedicalRecord,
  buildSeededMedicalRecordsScenario,
} from '../data/medicalRecords.data'
import { MedicalRecordsPage } from '../pages/medicalRecords.page'
import { login } from '../support/auth'

test.describe('Historia medyczna', () => {
  //KFO6
  test('tworzy dokument medyczny z załącznikiem PDF, przegląda, edytuje pliki i usuwa dokument', async ({
    page,
  }) => {
    await login(page)

    const medicalRecordsPage = new MedicalRecordsPage(page)
    await medicalRecordsPage.open()

    const initialAttachment = buildMedicalPdfAttachment()
    const record = buildMedicalRecord({ file: initialAttachment })
    await medicalRecordsPage.create(record)
    await expect(medicalRecordsPage.row(record.title)).toContainText(record.recordType)
    await expect(medicalRecordsPage.row(record.title)).toContainText('1')

    await medicalRecordsPage.verifyAttachmentVisibleInDetails(record.title, initialAttachment.name)

    const replacementAttachment = buildMedicalPdfAttachment()
    const updated = buildMedicalRecord({
      recordType: 'Konsultacja',
      description: 'Zaktualizowany opis z nowym załącznikiem',
    })
    await medicalRecordsPage.edit(record.title, updated, {
      removeExistingFiles: true,
      addFile: replacementAttachment,
    })
    await expect(medicalRecordsPage.row(record.title)).toHaveCount(0)
    await expect(medicalRecordsPage.row(updated.title)).toContainText(updated.recordType)
    await expect(medicalRecordsPage.row(updated.title)).toContainText('1')

    await medicalRecordsPage.verifyAttachmentVisibleInDetails(
      updated.title,
      replacementAttachment.name,
    )

    await medicalRecordsPage.remove(updated.title)
    await expect(medicalRecordsPage.row(updated.title)).toHaveCount(0)
  })

  //KFO6
  test('wyszukuje, filtruje po typie i sortuje historię medyczną seniora', async ({ page }) => {
    await login(page)

    const medicalRecordsPage = new MedicalRecordsPage(page)
    await medicalRecordsPage.open()

    const scenario = buildSeededMedicalRecordsScenario()

    await medicalRecordsPage.search('morfologii')
    await expect(medicalRecordsPage.row(scenario.oldestTestResultTitle)).toBeVisible()
    await expect(medicalRecordsPage.row(scenario.middlePrescriptionTitle)).toHaveCount(0)

    await medicalRecordsPage.search('')
    await medicalRecordsPage.filterByType('Recepta')
    await expect(medicalRecordsPage.row(scenario.middlePrescriptionTitle)).toBeVisible()
    await expect(medicalRecordsPage.row(scenario.oldestTestResultTitle)).toHaveCount(0)

    await medicalRecordsPage.filterByType('Wszystkie typy')

    await medicalRecordsPage.sortBy('Od najstarszych (data dokumentu)')
    await expect(medicalRecordsPage.dataRows().first()).toContainText(scenario.oldestTestResultTitle)

    await medicalRecordsPage.sortBy('Od najnowszych (data dokumentu)')
    await expect(medicalRecordsPage.dataRows().first()).toContainText(
      scenario.newestDischargeTitle,
    )
  })
})
