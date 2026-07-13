/** Thrown when a required environment variable is unset or empty. */
export class MissingEnvError extends Error {
  constructor(name: string) {
    super(`missing required env var: ${name}`)
    this.name = 'MissingEnvError'
  }
}

/** Read a string env var. With a `defaultValue`, returns it when the var is unset/empty; without one, an
 * unset/empty var throws `MissingEnvError`. */
export function envStr(name: string, defaultValue?: string): string {
  const value = process.env[name]
  if (value === undefined || value === '') {
    if (defaultValue === undefined) throw new MissingEnvError(name)
    return defaultValue
  }
  return value
}

/** Read a comma-separated env var as a list of trimmed, non-empty strings. With a `defaultValue`, returns
 * it when the var is unset/empty; without one, an unset/empty var throws `MissingEnvError`. (A var that is
 * set but parses to no items — e.g. `","` — returns an empty list, it does not throw.) */
export function envStrList(name: string, defaultValue?: string[]): string[] {
  const raw = process.env[name]
  if (raw === undefined || raw === '') {
    if (defaultValue === undefined) throw new MissingEnvError(name)
    return defaultValue
  }
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

/** Read an integer env var. With a `defaultValue`, returns it when the var is unset/empty (whitespace-only
 * counts as empty); without one, an unset/empty var throws `MissingEnvError`. A present-but-non-integer
 * value (e.g. `'1.5'` or `'abc'`) always throws. */
export function envInt(name: string, defaultValue?: number): number {
  const raw = process.env[name]?.trim()
  if (raw === undefined || raw === '') {
    if (defaultValue === undefined) throw new MissingEnvError(name)
    return defaultValue
  }
  const value = Number(raw)
  if (!Number.isInteger(value)) throw new MissingEnvError(name)
  return value
}

/** Read a boolean env var. With a `defaultValue`, returns it when the var is unset/empty (whitespace-only
 * counts as empty); without one, an unset/empty var throws `MissingEnvError`. The values `'1'`, `'true'`,
 * `'yes'`, `'enabled'`, and `'on'` are true (case-insensitive); every other present value is false. */
export function envBool(name: string, defaultValue?: boolean): boolean {
  const raw = process.env[name]?.trim()
  if (raw === undefined || raw === '') {
    if (defaultValue === undefined) throw new MissingEnvError(name)
    return defaultValue
  }
  return ['1', 'true', 'yes', 'enabled', 'on'].includes(raw.toLowerCase())
}
