import { expect, test } from '@playwright/test'
import { e2eEnv } from '../config/env'
import {
  buildProfilePersonalData,
  profileValidationMessages,
} from '../data/profile.data'
import { ProfilePage } from '../pages/profile.page'
import { login } from '../support/auth'
import { openFromSidebar } from '../support/navigation'

test.describe('Konto i bezpieczeństwo', () => {
  test('aktualizuje dane osobowe opiekuna i przywraca poprzednie wartości', async ({ page }) => {
    await login(page)

    const profilePage = new ProfilePage(page)
    await profilePage.open()

    await expect(profilePage.emailInput()).toHaveValue(e2eEnv.user.identifier)
    await expect(profilePage.savePersonalDataButton()).toBeDisabled()

    const original = await profilePage.getPersonalData()
    const updated = buildProfilePersonalData()

    await profilePage.updatePersonalData(updated)
    await expect(page.getByText('Dane osobowe zostały zapisane')).toBeVisible()

    await openFromSidebar(page, 'Pulpit')
    await profilePage.open()
    await expect(profilePage.firstNameInput()).toHaveValue(updated.firstName)
    await expect(profilePage.lastNameInput()).toHaveValue(updated.lastName)

    await profilePage.updatePersonalData(original)
    await expect(profilePage.firstNameInput()).toHaveValue(original.firstName)
    await expect(profilePage.lastNameInput()).toHaveValue(original.lastName)
  })

  test('waliduje formularz danych osobowych oraz modal usunięcia konta bez modyfikacji hasła', async ({ page }) => {
    await login(page)

    const profilePage = new ProfilePage(page)
    await profilePage.open()

    await profilePage.fillPersonalData({ firstName: '', lastName: '' })
    await profilePage.savePersonalDataButton().click()
    await expect(page.getByText(profileValidationMessages.requiredFirstName)).toBeVisible()
    await expect(page.getByText(profileValidationMessages.requiredLastName)).toBeVisible()

    await profilePage.phoneNumberInput().fill('123')
    await profilePage.savePersonalDataButton().click()
    await expect(page.getByText(profileValidationMessages.invalidPhoneNumber)).toBeVisible()

    await profilePage.emailInput().fill('niepoprawny-email')
    await profilePage.savePersonalDataButton().click()
    await expect(page.getByText(profileValidationMessages.invalidEmail)).toBeVisible()

    await profilePage.openDeleteAccountModal()
    const deleteModal = profilePage.deleteAccountModal()
    await expect(deleteModal).toBeVisible()
    await expect(deleteModal.getByRole('button', { name: 'Usuń konto' })).toBeDisabled()
    await profilePage.cancelDeleteAccountModal()
  })
})
