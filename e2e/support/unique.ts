export const uniqueSuffix = (): string => `${Date.now()}${Math.floor(Math.random() * 1000)}`

export const uniqueName = (prefix: string): string => `${prefix} ${uniqueSuffix()}`
