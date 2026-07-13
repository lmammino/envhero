import { envBool, envInt, envStr, envStrList, MissingEnvError } from 'envhero'

const stringValue: string = envStr('STRING_VALUE')
const stringDefault: string = envStr('STRING_DEFAULT', 'fallback')
const listValue: string[] = envStrList('LIST_VALUE')
const listDefault: string[] = envStrList('LIST_DEFAULT', ['fallback'])
const intValue: number = envInt('INT_VALUE')
const intDefault: number = envInt('INT_DEFAULT', 42)
const boolValue: boolean = envBool('BOOL_VALUE')
const boolDefault: boolean = envBool('BOOL_DEFAULT', true)
const error: Error = new MissingEnvError('REQUIRED_VALUE')

void [
  stringValue,
  stringDefault,
  listValue,
  listDefault,
  intValue,
  intDefault,
  boolValue,
  boolDefault,
  error,
]

// @ts-expect-error envStr defaults must be strings
envStr('STRING_VALUE', 42)

// @ts-expect-error envStrList defaults must be string arrays
envStrList('LIST_VALUE', [42])

// @ts-expect-error envInt defaults must be numbers
envInt('INT_VALUE', '42')

// @ts-expect-error envBool defaults must be booleans
envBool('BOOL_VALUE', 'true')
