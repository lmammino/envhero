# envhero

Tiny, typed helpers for reading environment variables.

> **Warning:** This is an early alpha release. The API is not stable and may change without notice.

## Installation

```bash
npm install envhero@alpha
```

## Usage

```ts
import { envStr } from 'envhero'

const databaseUrl = envStr('DATABASE_URL')
const logLevel = envStr('LOG_LEVEL', 'info')
```

## API

### `envStr(name, defaultValue?)`

Reads a string environment variable. An unset or empty variable returns `defaultValue` when provided; otherwise it throws `MissingEnvError`.

### `MissingEnvError`

The error thrown when a required environment variable is unset or empty.
