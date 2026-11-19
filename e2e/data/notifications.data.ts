import { uniqueName } from '../support/unique'

export type NotificationCategoryLabel =
  | 'Wszystkie kategorie'
  | 'Alerty SOS'
  | 'Geostrefy — wyjście'
  | 'Geostrefy — wejście'
  | 'Poziom baterii'
  | 'Zadania i leki'
  | 'Zaproszenia do opieki'

export interface NotificationsScenarioData {
  sosTitle: string
  lowBatteryTitle: string
  lowBatteryDetailsText: string
  incidentGpsText: string
  resolutionNote: string
}

export const buildNotificationsScenario = (
  overrides: Partial<NotificationsScenarioData> = {},
): NotificationsScenarioData => ({
  sosTitle: 'Wezwanie pomocy SOS',
  lowBatteryTitle: 'Niski poziom baterii',
  lowBatteryDetailsText: 'Poziom baterii: 15%',
  incidentGpsText: 'Pozycja GPS: 51.1079, 17.0385',
  resolutionNote: uniqueName('Skontaktowano się z seniorem'),
  ...overrides,
})
