import { expect, type Locator, type Page } from '@playwright/test'
import type { RoutineFilterTabLabel, RoutineTaskFormData } from '../data/routines.data'
import { confirmDialog, getDialog } from '../support/dialog'
import { openFromSidebar } from '../support/navigation'

const CREATE_TITLE = 'Dodaj nowe zadanie'
const EDIT_TITLE = 'Edytuj zadanie'
const DELETE_TITLE = 'Usuń zadanie'

export class RoutinesPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await openFromSidebar(this.page, 'Zadania')
    await expect(this.page.getByRole('heading', { name: 'Zarządzanie zadaniami', level: 1 })).toBeVisible()
    await this.page.getByRole('tab', { name: 'Zasady realizacji zadań seniora' }).click()
  }

  async openLiveOccurrences(): Promise<void> {
    await openFromSidebar(this.page, 'Zadania')
    await expect(this.page.getByRole('heading', { name: 'Zarządzanie zadaniami', level: 1 })).toBeVisible()
    await this.page.getByRole('tab', { name: 'Realizacja zadań', exact: true }).click()
    await expect(this.page.getByRole('heading', { name: 'Realizacja zadań' })).toBeVisible()
  }

  async filterByTab(tab: RoutineFilterTabLabel): Promise<void> {
    await this.page.getByRole('button', { name: tab, exact: true }).click()
  }

  row(title: string): Locator {
    return this.page.getByRole('row').filter({ hasText: title })
  }

  async create(task: RoutineTaskFormData): Promise<void> {
    await this.page.getByRole('button', { name: 'Dodaj zadanie' }).click()
    const dialog = getDialog(this.page, CREATE_TITLE)
    await this.fillAndSave(dialog, task)
  }

  async edit(title: string, task: RoutineTaskFormData): Promise<void> {
    await this.row(title).getByRole('button', { name: 'Edytuj' }).click()
    const dialog = getDialog(this.page, EDIT_TITLE)
    await dialog.getByRole('button', { name: 'Usuń' }).first().click()
    await this.fillAndSave(dialog, task)
  }

  async remove(title: string): Promise<void> {
    await this.row(title).getByRole('button', { name: 'Usuń' }).click()
    await confirmDialog(this.page, DELETE_TITLE, 'Usuń')
    await expect(getDialog(this.page, DELETE_TITLE)).toBeHidden()
  }

  private async fillAndSave(dialog: Locator, task: RoutineTaskFormData): Promise<void> {
    await dialog.getByLabel('Typ zadania').selectOption({ label: task.type })
    await dialog.getByLabel('Tytuł zadania').fill(task.title)
    await dialog.getByLabel('Szczegółowe instrukcje').fill(task.instructions)
    await this.fillTimes(dialog, task.times)
    await dialog.getByRole('button', { name: 'Zapisz' }).click()
    await expect(dialog).toBeHidden()
  }

  private async fillTimes(dialog: Locator, times: string[]): Promise<void> {
    const timeInputs = dialog.getByLabel('Godzina przypomnienia')
    const currentCount = await timeInputs.count()

    for (let i = currentCount; i < times.length; i++) {
      await dialog.getByRole('button', { name: '+ Dodaj kolejną godzinę' }).click()
    }

    for (let i = 0; i < times.length; i++) {
      await timeInputs.nth(i).fill(times[i])
    }
  }
}
