import assert from 'node:assert/strict'
import { afterEach, beforeEach, describe, it } from 'node:test'

import { envBool, envInt, envStr, envStrList, MissingEnvError } from 'envhero'

describe('envhero', () => {
  const key = 'ENVHERO_TEST_VAR'

  beforeEach(() => {
    delete process.env[key]
  })

  afterEach(() => {
    delete process.env[key]
  })

  describe('MissingEnvError', () => {
    it('has a useful type, name, and message', () => {
      const error = new MissingEnvError(key)

      assert.ok(error instanceof Error)
      assert.equal(error.name, 'MissingEnvError')
      assert.equal(error.message, `missing required env var: ${key}`)
    })
  })

  describe('envStr', () => {
    it('returns a present value', () => {
      process.env[key] = 'heroic'
      assert.equal(envStr(key, 'fallback'), 'heroic')
    })

    it('uses the default for unset and empty values', () => {
      assert.equal(envStr(key, 'fallback'), 'fallback')
      process.env[key] = ''
      assert.equal(envStr(key, 'fallback'), 'fallback')
    })

    it('throws when required and unset or empty', () => {
      assert.throws(() => envStr(key), MissingEnvError)
      process.env[key] = ''
      assert.throws(() => envStr(key), MissingEnvError)
    })

    it('preserves non-empty whitespace', () => {
      process.env[key] = '  '
      assert.equal(envStr(key), '  ')
    })
  })

  describe('envStrList', () => {
    it('splits, trims, and removes empty items', () => {
      process.env[key] = ' a , b ,, c '
      assert.deepEqual(envStrList(key, ['fallback']), ['a', 'b', 'c'])
    })

    it('returns the provided default for unset and empty values', () => {
      const fallback = ['sidekick']
      assert.equal(envStrList(key, fallback), fallback)
      process.env[key] = ''
      assert.equal(envStrList(key, fallback), fallback)
    })

    it('throws when required and unset or empty', () => {
      assert.throws(() => envStrList(key), MissingEnvError)
      process.env[key] = ''
      assert.throws(() => envStrList(key), MissingEnvError)
    })

    it('returns an empty list when a present value parses to no items', () => {
      process.env[key] = ' , , '
      assert.deepEqual(envStrList(key), [])
    })
  })

  describe('envInt', () => {
    it('reads an integer and trims whitespace', () => {
      process.env[key] = ' 7 '
      assert.equal(envInt(key, 42), 7)
    })

    it('uses the default for unset, empty, and whitespace-only values', () => {
      assert.equal(envInt(key, 42), 42)
      process.env[key] = ''
      assert.equal(envInt(key, 42), 42)
      process.env[key] = '  '
      assert.equal(envInt(key, 42), 42)
    })

    it('throws when required and unset, empty, or whitespace-only', () => {
      assert.throws(() => envInt(key), MissingEnvError)
      process.env[key] = ''
      assert.throws(() => envInt(key), MissingEnvError)
      process.env[key] = '  '
      assert.throws(() => envInt(key), MissingEnvError)
    })

    it('throws for a non-number or non-integer even with a default', () => {
      process.env[key] = 'not-a-number'
      assert.throws(() => envInt(key, 42), MissingEnvError)
      process.env[key] = '1.5'
      assert.throws(() => envInt(key, 42), MissingEnvError)
    })
  })

  describe('envBool', () => {
    it('recognizes true values case-insensitively', () => {
      for (const value of ['1', 'true', 'TRUE', 'yes', 'Enabled', 'ON']) {
        process.env[key] = value
        assert.equal(envBool(key), true)
      }
    })

    it('returns false for every other present value', () => {
      for (const value of ['0', 'false', 'no', 'disabled', 'off', 'hero']) {
        process.env[key] = value
        assert.equal(envBool(key), false)
      }
    })

    it('trims values before parsing', () => {
      process.env[key] = '  YES  '
      assert.equal(envBool(key), true)
    })

    it('uses the default for unset, empty, and whitespace-only values', () => {
      assert.equal(envBool(key, true), true)
      process.env[key] = ''
      assert.equal(envBool(key, false), false)
      process.env[key] = '  '
      assert.equal(envBool(key, true), true)
    })

    it('throws when required and unset, empty, or whitespace-only', () => {
      assert.throws(() => envBool(key), MissingEnvError)
      process.env[key] = ''
      assert.throws(() => envBool(key), MissingEnvError)
      process.env[key] = '  '
      assert.throws(() => envBool(key), MissingEnvError)
    })
  })
})
