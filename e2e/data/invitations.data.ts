export interface InvitationScenarioData {
  seededSeniorName: string
  secondSeededSeniorName: string
  unpairedSeniorFirstName: string
  unpairedSeniorFullName: string
  firstSeniorContactName: string
  secondSeniorContactName: string
  secondSeniorHomeAddress: string
  ownCodeErrorMessage: string
}

export const buildInvitationScenario = (
  overrides: Partial<InvitationScenarioData> = {},
): InvitationScenarioData => ({
  seededSeniorName: 'Jan Kowalski',
  secondSeededSeniorName: 'Maria Wiśniewska',
  unpairedSeniorFirstName: 'Marek',
  unpairedSeniorFullName: 'Marek Zieliński',
  firstSeniorContactName: 'Piotr Kowalski',
  secondSeniorContactName: 'Katarzyna Wiśniewska',
  secondSeniorHomeAddress: 'Floriańska 15/3, 31-019 Kraków, PL',
  ownCodeErrorMessage: 'Nie można użyć własnego kodu ani kodu użytkownika o tej samej roli.',
  ...overrides,
})
