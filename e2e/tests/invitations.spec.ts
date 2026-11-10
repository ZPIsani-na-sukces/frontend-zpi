import { expect, test } from '@playwright/test'
import { buildInvitationScenario } from '../data/invitations.data'
import { InvitationsPage } from '../pages/invitations.page'
import { login } from '../support/auth'

test.describe('Podopieczni i zaproszenia', () => {
  test('generuje kod zaproszenia opiekuna, kopiuje go i waliduje próbę użycia własnego kodu', async ({ page }) => {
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
})
