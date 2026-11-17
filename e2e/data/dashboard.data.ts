export interface DashboardScenarioData {
  lowBatteryPercent: string
  lowBatteryLabel: string
  sosBadgeLabel: string
  gpsCoordinatesText: string
  confirmedTaskTitle: string
  pendingTaskTitle: string
  skippedTaskTitle: string
}

export const buildDashboardScenario = (
  overrides: Partial<DashboardScenarioData> = {},
): DashboardScenarioData => ({
  lowBatteryPercent: '15%',
  lowBatteryLabel: 'Niski poziom',
  sosBadgeLabel: '(w tym SOS)',
  gpsCoordinatesText: '51.10788, 17.03854 (±5 m)',
  confirmedTaskTitle: 'Poranne leki',
  pendingTaskTitle: 'Śniadanie dietetyczne',
  skippedTaskTitle: 'Szklanka wody',
  ...overrides,
})
