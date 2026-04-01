import dotenv from 'dotenv'
import os from 'node:os'
import app, { ensureSchema } from './app.js'
import { pool } from './db.js'

dotenv.config({ override: true })

const host = process.env.API_HOST || '0.0.0.0'
const port = Number(process.env.API_PORT || 3001)

const getLanUrls = (activePort) => {
  const interfaces = os.networkInterfaces()

  return Object.values(interfaces)
    .flat()
    .filter((details) => details && details.family === 'IPv4' && !details.internal)
    .map((details) => `http://${details.address}:${activePort}`)
}

app.listen(port, host, async () => {
  try {
    await ensureSchema()
    await pool.query('SELECT 1')
    console.log(`API server running on http://localhost:${port}`)

    const lanUrls = getLanUrls(port)

    if (lanUrls.length > 0) {
      console.log('API also available on your local network:')
      lanUrls.forEach((url) => console.log(`  ${url}`))
    }
  } catch (error) {
    console.error('Failed to connect to MySQL:', error.message)
  }
})
