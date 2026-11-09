import { expect, test } from '@playwright/test'
import { buildRoutineTask } from '../data/routines.data'
import { RoutinesPage } from '../pages/routines.page'
import { login } from '../support/auth'

test.describe('Zadania', () => {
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
})
