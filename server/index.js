import dotenv from 'dotenv'
import app, { ensureSchema } from './app.js'
import { pool } from './db.js'

dotenv.config({ override: true })

const port = Number(process.env.API_PORT || 3001)

app.listen(port, async () => {
  try {
    await ensureSchema()
    await pool.query('SELECT 1')
    console.log(`API server running on http://localhost:${port}`)
  } catch (error) {
    console.error('Failed to connect to MySQL:', error.message)
  }
})
