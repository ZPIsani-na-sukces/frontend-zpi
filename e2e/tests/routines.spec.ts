import { expect, test } from '@playwright/test'
import { buildLiveOccurrencesScenario, buildRoutineTask } from '../data/routines.data'
import { RoutinesPage } from '../pages/routines.page'
import { login } from '../support/auth'

test.describe('Zadania', () => {
  //KFO5
  test('tworzy, edytuje i usuwa zadanie', async ({ page }) => {
    await login(page)

    const routinesPage = new RoutinesPage(page)
    await routinesPage.open()

    const task = buildRoutineTask()
    await routinesPage.create(task)
    await expect(routinesPage.row(task.title)).toContainText(task.type)
    await expect(routinesPage.row(task.title)).toContainText(task.times.join(', '))

    const updated = buildRoutineTask({
      type: 'Posiłek',
      instructions: 'Zjedz ciepły obiad',
      times: ['09:00', '13:15', '19:45'],
    })
    await routinesPage.edit(task.title, updated)
    await expect(routinesPage.row(task.title)).toHaveCount(0)
    await expect(routinesPage.row(updated.title)).toContainText(updated.type)
    await expect(routinesPage.row(updated.title)).toContainText(updated.times.join(', '))

    await routinesPage.remove(updated.title)
    await expect(routinesPage.row(updated.title)).toHaveCount(0)
  })

  //KFO5
  test('prezentuje na żywo statusy potwierdzenia dzisiejszych zadań (leki, posiłki, nawodnienie) i filtruje po typie', async ({
    page,
  }) => {
    await login(page)

    const routinesPage = new RoutinesPage(page)
    await routinesPage.openLiveOccurrences()

    const scenario = buildLiveOccurrencesScenario()

    await expect(routinesPage.row(scenario.confirmedMedicationTitle)).toContainText('Leki')
    await expect(routinesPage.row(scenario.confirmedMedicationTitle)).toContainText('Wykonano')

    await expect(routinesPage.row(scenario.pendingMealTitle)).toContainText('Posiłek')
    await expect(routinesPage.row(scenario.pendingMealTitle)).toContainText('Oczekuje')

    await expect(routinesPage.row(scenario.skippedHydrationTitle)).toContainText('Nawodnienie')
    await expect(routinesPage.row(scenario.skippedHydrationTitle)).toContainText('Pominięto')

    await routinesPage.filterByTab('Leki')
    await expect(routinesPage.row(scenario.confirmedMedicationTitle)).toBeVisible()
    await expect(routinesPage.row(scenario.pendingMealTitle)).toHaveCount(0)

    await routinesPage.filterByTab('Posiłki')
    await expect(routinesPage.row(scenario.pendingMealTitle)).toBeVisible()
    await expect(routinesPage.row(scenario.confirmedMedicationTitle)).toHaveCount(0)

    await routinesPage.filterByTab('Nawodnienie')
    await expect(routinesPage.row(scenario.skippedHydrationTitle)).toBeVisible()
    await expect(routinesPage.row(scenario.pendingMealTitle)).toHaveCount(0)

    await routinesPage.filterByTab('Wszystkie')
    await expect(routinesPage.row(scenario.confirmedMedicationTitle)).toBeVisible()
    await expect(routinesPage.row(scenario.pendingMealTitle)).toBeVisible()
    await expect(routinesPage.row(scenario.skippedHydrationTitle)).toBeVisible()
  })
})
