import { expect, test } from '@playwright/test'
import { buildNotificationsScenario } from '../data/notifications.data'
import { NotificationsPage } from '../pages/notifications.page'
import { login } from '../support/auth'
import { ensureOpenSosIncident } from '../support/seniorApi'

test.describe('Powiadomienia i incydenty bezpieczeństwa', () => {
  //KFO4
  test('filtruje powiadomienie o niskim poziomie baterii i wyświetla szczegóły incydentu', async ({
    page,
  }) => {
    await login(page)

    const notificationsPage = new NotificationsPage(page)
    await notificationsPage.open()

    const scenario = buildNotificationsScenario()
    await notificationsPage.filterByCategory('Poziom baterii')
    await expect(notificationsPage.row(scenario.lowBatteryTitle)).toContainText('Bateria')

    const dialog = await notificationsPage.openDetails(scenario.lowBatteryTitle)
    await expect(dialog.getByText(scenario.lowBatteryDetailsText)).toBeVisible()
    await expect(dialog.getByText(scenario.incidentGpsText)).toBeVisible()
    await notificationsPage.closeDetails(scenario.lowBatteryTitle)
  })

  //KFO3
  test('wyświetla lokalizację ze zgłoszenia SOS oraz potwierdza i rozwiązuje incydent SOS', async ({
    page,
    request,
  }) => {
    await ensureOpenSosIncident(request)
    await login(page)

    const notificationsPage = new NotificationsPage(page)
    await notificationsPage.open()

    const scenario = buildNotificationsScenario()
    await notificationsPage.filterByCategory('Alerty SOS')
    await expect(notificationsPage.row(scenario.sosTitle)).toContainText('SOS')

    const dialog = await notificationsPage.openDetails(scenario.sosTitle)
    await expect(dialog.getByText(scenario.incidentGpsText)).toBeVisible()
    await expect(dialog.getByText('Status: Otwarty')).toBeVisible()

    await notificationsPage.acknowledgeIncident(dialog)
    await notificationsPage.resolveIncident(dialog, scenario.resolutionNote)
    await expect(dialog.getByText(`Notatka: ${scenario.resolutionNote}`)).toBeVisible()

    await notificationsPage.closeDetails(scenario.sosTitle)
    await ensureOpenSosIncident(request)
  })
})
