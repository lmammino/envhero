/** Thrown when a required environment variable is unset or empty. */
export class MissingEnvError extends Error {
  constructor(name: string) {
    super(`missing required env var: ${name}`)
    this.name = 'MissingEnvError'
  }
}

/**
 * Read a string environment variable.
 *
 * Returns `defaultValue` when the variable is unset or empty.
 * Throws `MissingEnvError` when no default is provided.
 */
export function envStr(name: string, defaultValue?: string): string {
  const value = process.env[name]

  if (value === undefined || value === '') {
    if (defaultValue === undefined) {
      throw new MissingEnvError(name)
    }

    return defaultValue
  }

  return value
}
