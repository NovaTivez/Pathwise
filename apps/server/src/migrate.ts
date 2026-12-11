import { openDatabase, defaultDatabasePath } from './database.ts'
import { mkdirSync } from 'node:fs'
import { runtimeConfig, assertDurableMount } from './runtime-config.ts'
if (process.env.NODE_ENV === 'production') {
  const settings = runtimeConfig()
  if (settings.ephemeralDemo) mkdirSync(settings.persistentDir, { recursive: true })
  else assertDurableMount(settings.persistentDir)
}
const db = openDatabase(process.env.DATABASE_PATH || defaultDatabasePath)
db.close()
console.log('SQLite migrations are up to date.')
