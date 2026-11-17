import { expect, test } from '@playwright/test'
import { buildDashboardScenario } from '../data/dashboard.data'
import { DashboardPage } from '../pages/dashboard.page'
import { login } from '../support/auth'
import { ensureOpenSosIncident } from '../support/seniorApi'

test.describe('Pulpit opiekuna', () => {
  //KFO3, KFO4, KFO5
  test('wyświetla lokalizację GPS seniora, alert SOS, niski poziom baterii oraz statusy dzisiejszych zadań', async ({
    page,
    request,
  }) => {
    await ensureOpenSosIncident(request)
    await login(page)

    const dashboardPage = new DashboardPage(page)
    await dashboardPage.open()

    const scenario = buildDashboardScenario()

    await expect(page.getByText('Bateria urządzenia')).toBeVisible()
    await expect(page.getByText(scenario.lowBatteryPercent, { exact: true })).toBeVisible()
    await expect(page.getByText(scenario.lowBatteryLabel, { exact: true })).toBeVisible()

    await expect(page.getByText('Bezpieczeństwo', { exact: true })).toBeVisible()
    await expect(page.getByText(scenario.sosBadgeLabel)).toBeVisible()

    await expect(page.getByText('Ostatnia pozycja GPS', { exact: true })).toBeVisible()
    await expect(page.getByText(scenario.gpsCoordinatesText)).toBeVisible()

    await expect(dashboardPage.taskRow(scenario.confirmedTaskTitle)).toContainText('Wykonano')
    await expect(dashboardPage.taskRow(scenario.pendingTaskTitle)).toContainText('Oczekuje')
    await expect(dashboardPage.taskRow(scenario.skippedTaskTitle)).toContainText('Pominięto')
  })
})
