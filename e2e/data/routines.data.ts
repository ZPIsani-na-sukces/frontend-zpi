import { uniqueName } from '../support/unique'

export type RoutineTypeLabel = 'Leki' | 'Posiłek' | 'Nawodnienie'

export type RoutineFilterTabLabel = 'Wszystkie' | 'Leki' | 'Posiłki' | 'Nawodnienie'

export interface RoutineTaskFormData {
  type: RoutineTypeLabel
  title: string
  instructions: string
  times: string[]
}

export interface LiveOccurrencesScenarioData {
  confirmedMedicationTitle: string
  pendingMealTitle: string
  skippedHydrationTitle: string
}

export const buildRoutineTask = (overrides: Partial<RoutineTaskFormData> = {}): RoutineTaskFormData => ({
  type: 'Leki',
  title: uniqueName('E2E Zadanie'),
  instructions: 'Jedna tabletka po posiłku',
  times: ['08:30', '14:00'],
  ...overrides,
})

export const buildLiveOccurrencesScenario = (
  overrides: Partial<LiveOccurrencesScenarioData> = {},
): LiveOccurrencesScenarioData => ({
  confirmedMedicationTitle: 'Poranne leki',
  pendingMealTitle: 'Śniadanie dietetyczne',
  skippedHydrationTitle: 'Szklanka wody',
  ...overrides,
})
