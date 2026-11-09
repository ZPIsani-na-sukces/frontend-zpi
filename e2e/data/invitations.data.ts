export interface InvitationScenarioData {
  seededSeniorName: string
  ownCodeErrorMessage: string
}

export const buildInvitationScenario = (
  overrides: Partial<InvitationScenarioData> = {},
): InvitationScenarioData => ({
  seededSeniorName: 'Jan Kowalski',
  ownCodeErrorMessage: 'Nie można użyć własnego kodu ani kodu użytkownika o tej samej roli.',
  ...overrides,
})
