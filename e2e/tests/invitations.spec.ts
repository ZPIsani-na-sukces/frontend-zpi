import { expect, test } from '@playwright/test'
import { buildInvitationScenario } from '../data/invitations.data'
import { ContactsPage } from '../pages/contacts.page'
import { GeozonesPage } from '../pages/geozones.page'
import { InvitationsPage } from '../pages/invitations.page'
import { login } from '../support/auth'
import { createSeniorInvitationCode } from '../support/seniorApi'
import { activeSeniorSelectorButton, selectSeniorFromSidebar } from '../support/seniorSelector'

test.describe('Podopieczni, parowanie i przełączanie profili', () => {
  //KFO9
  test('generuje kod zaproszenia opiekuna, kopiuje go i waliduje próbę użycia własnego kodu', async ({
    page,
  }) => {
    await login(page)

    const invitationsPage = new InvitationsPage(page)
    await invitationsPage.open()

    const scenario = buildInvitationScenario()
    await expect(invitationsPage.row(scenario.seededSeniorName)).toContainText('Połączono')

    const code = await invitationsPage.generateCode()
    await invitationsPage.copyGeneratedCode()
    await expect(invitationsPage.copiedCodeButton()).toBeVisible()

    await invitationsPage.checkCode(code)
    await expect(invitationsPage.alert()).toContainText(scenario.ownCodeErrorMessage)
  })

  //KFO9
  test('paruje opiekuna z aplikacją seniora za pomocą kodu zaproszenia i rozłącza relację', async ({
    page,
    request,
  }) => {
    const seniorCode = await createSeniorInvitationCode(request)
    await login(page)

    const invitationsPage = new InvitationsPage(page)
    await invitationsPage.open()

    const scenario = buildInvitationScenario()
    await invitationsPage.checkCode(seniorCode)

    const previewDialog = invitationsPage.previewDialog()
    await expect(previewDialog).toContainText(scenario.unpairedSeniorFirstName)
    await expect(previewDialog).toContainText('Rola: Senior')

    await invitationsPage.acceptPreviewModal()
    await expect(invitationsPage.row(scenario.unpairedSeniorFullName)).toContainText('Połączono')

    await invitationsPage.removeSenior(scenario.unpairedSeniorFullName)
    await expect(invitationsPage.row(scenario.unpairedSeniorFullName)).toHaveCount(0)
  })

  //KFO10
  test('przełącza się pomiędzy profilami podopiecznych i wyświetla dane wybranego seniora', async ({
    page,
  }) => {
    await login(page)

    const scenario = buildInvitationScenario()
    await expect(activeSeniorSelectorButton(page, scenario.seededSeniorName)).toBeVisible()

    const contactsPage = new ContactsPage(page)
    await contactsPage.open()
    await expect(contactsPage.row(scenario.firstSeniorContactName)).toBeVisible()
    await expect(contactsPage.row(scenario.secondSeniorContactName)).toHaveCount(0)

    await selectSeniorFromSidebar(page, scenario.seededSeniorName, scenario.secondSeededSeniorName)
    await expect(contactsPage.row(scenario.secondSeniorContactName)).toBeVisible()
    await expect(contactsPage.row(scenario.firstSeniorContactName)).toHaveCount(0)

    const geozonesPage = new GeozonesPage(page)
    await geozonesPage.open()
    await expect(page.getByText(scenario.secondSeniorHomeAddress)).toBeVisible()

    await selectSeniorFromSidebar(page, scenario.secondSeededSeniorName, scenario.seededSeniorName)
    await expect(page.getByText(scenario.secondSeniorHomeAddress)).toHaveCount(0)
  })
})
