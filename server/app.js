import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import { randomUUID } from 'node:crypto'
import { pool } from './db.js'
import {
  hashPassword,
  signAuthToken,
  verifyAuthToken,
  verifyPassword,
} from './auth.js'

dotenv.config({ override: true })

const app = express()
const defaultSettings = {
  budget: 0,
  totalBalance: 0,
}

let schemaPromise

const mapTransactionRow = (row) => ({
  id: row.id,
  amount: Number(row.amount),
  category: row.category,
  date: row.date instanceof Date ? row.date.toISOString().split('T')[0] : row.date,
  note: row.note,
})

const formatFullNameFromEmail = (email) =>
  email
    .split('@')[0]
    .replace(/[._-]+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ') || 'Extrackk User'

const normalizeEmail = (email) => email.trim().toLowerCase()

const createAuthResponse = (user) => ({
  token: signAuthToken({
    id: user.id,
    email: user.email,
  }),
  user: {
    id: user.id,
    fullName: user.full_name,
    email: user.email,
    membership: user.membership,
  },
})

const ensureSchema = async () => {
  if (!schemaPromise) {
    schemaPromise = (async () => {
      const databaseName = process.env.DB_NAME || 'extrackk_finance'

      await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
          id INT PRIMARY KEY AUTO_INCREMENT,
          full_name VARCHAR(120) NOT NULL,
          email VARCHAR(190) NOT NULL UNIQUE,
          password_hash VARCHAR(255) NULL,
          membership VARCHAR(50) NOT NULL DEFAULT 'Basic Member',
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )
      `)
      const [passwordHashColumn] = await pool.execute(
        `
          SELECT COLUMN_NAME
          FROM information_schema.COLUMNS
          WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'users' AND COLUMN_NAME = 'password_hash'
        `,
        [databaseName],
      )

      if (passwordHashColumn.length === 0) {
        await pool.query(`
          ALTER TABLE users
          ADD COLUMN password_hash VARCHAR(255) NULL
        `)
      }

      await pool.query(`
        ALTER TABLE users
        MODIFY COLUMN membership VARCHAR(50) NOT NULL DEFAULT 'Basic Member'
      `)
      await pool.query(`
        CREATE TABLE IF NOT EXISTS finance_settings (
          user_id INT PRIMARY KEY,
          budget DECIMAL(12,2) NOT NULL DEFAULT 0,
          total_balance DECIMAL(12,2) NOT NULL DEFAULT 0,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          CONSTRAINT fk_finance_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        )
      `)
      await pool.query(`
        CREATE TABLE IF NOT EXISTS transactions (
          id CHAR(36) PRIMARY KEY,
          user_id INT NOT NULL,
          amount DECIMAL(12,2) NOT NULL,
          category VARCHAR(30) NOT NULL,
          date DATE NOT NULL,
          note VARCHAR(255) NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          CONSTRAINT fk_transactions_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        )
      `)
    })()
  }

  return schemaPromise
}

const ensureUserFinanceState = async (userId) => {
  await pool.execute(
    `
      INSERT INTO finance_settings (user_id, budget, total_balance)
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE
        user_id = user_id
    `,
    [userId, defaultSettings.budget, defaultSettings.totalBalance],
  )
}

const getBearerToken = (request) => {
  const authorizationHeader = request.headers.authorization

  if (!authorizationHeader?.startsWith('Bearer ')) {
    return null
  }

  return authorizationHeader.slice('Bearer '.length)
}

const requireAuth = async (request, response, next) => {
  await ensureSchema()

  const token = getBearerToken(request)
  const authPayload = verifyAuthToken(token)

  if (!authPayload?.id) {
    response.status(401).json({ message: 'Please sign in to continue.' })
    return
  }

  const [[user]] = await pool.execute(
    'SELECT id, full_name, email, membership FROM users WHERE id = ?',
    [authPayload.id],
  )

  if (!user) {
    response.status(401).json({ message: 'Your session is no longer valid. Please sign in again.' })
    return
  }

  request.auth = {
    userId: user.id,
    email: user.email,
    fullName: user.full_name,
    membership: user.membership,
  }

  next()
}

const validateCredentials = ({ fullName, email, password }, isRegistration) => {
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    const error = new Error('Enter a valid email address.')
    error.statusCode = 400
    throw error
  }

  if (!password || typeof password !== 'string' || password.length < 8) {
    const error = new Error('Password must be at least 8 characters long.')
    error.statusCode = 400
    throw error
  }

  if (isRegistration && (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2)) {
    const error = new Error('Enter your full name to create an account.')
    error.statusCode = 400
    throw error
  }
}

app.use(
  cors({
    origin: process.env.CLIENT_URL || true,
    credentials: true,
  }),
)
app.use(express.json())

app.get('/api/health', async (_request, response) => {
  try {
    await ensureSchema()
    await pool.query('SELECT 1')
    response.json({ ok: true })
  } catch (error) {
    response.status(500).json({ ok: false, message: error.message })
  }
})

app.post('/api/register', async (request, response) => {
  try {
    await ensureSchema()

    const fullName = request.body?.fullName?.trim()
    const email = normalizeEmail(request.body?.email || '')
    const password = request.body?.password || ''

    validateCredentials({ fullName, email, password }, true)

    const [existingUsers] = await pool.execute('SELECT id FROM users WHERE email = ?', [email])

    if (existingUsers.length > 0) {
      response.status(409).json({ message: 'An account with this email already exists.' })
      return
    }

    const [result] = await pool.execute(
      `
        INSERT INTO users (full_name, email, password_hash, membership)
        VALUES (?, ?, ?, ?)
      `,
      [fullName, email, hashPassword(password), 'Basic Member'],
    )

    await ensureUserFinanceState(result.insertId)

    const [[user]] = await pool.execute(
      'SELECT id, full_name, email, membership FROM users WHERE id = ?',
      [result.insertId],
    )

    response.status(201).json(createAuthResponse(user))
  } catch (error) {
    response.status(error.statusCode || 500).json({ message: error.message })
  }
})

app.post('/api/login', async (request, response) => {
  try {
    await ensureSchema()

    const email = normalizeEmail(request.body?.email || '')
    const password = request.body?.password || ''

    validateCredentials({ fullName: formatFullNameFromEmail(email), email, password }, false)

    const [[user]] = await pool.execute(
      'SELECT id, full_name, email, membership, password_hash FROM users WHERE email = ?',
      [email],
    )

    if (!user || !verifyPassword(password, user.password_hash)) {
      response.status(401).json({ message: 'Incorrect email or password.' })
      return
    }

    await ensureUserFinanceState(user.id)
    response.json(createAuthResponse(user))
  } catch (error) {
    response.status(error.statusCode || 500).json({ message: error.message })
  }
})

app.get('/api/bootstrap', requireAuth, async (request, response) => {
  try {
    await ensureUserFinanceState(request.auth.userId)

    const [[settings]] = await pool.execute(
      'SELECT budget, total_balance FROM finance_settings WHERE user_id = ?',
      [request.auth.userId],
    )
    const [transactions] = await pool.execute(
      `
        SELECT id, amount, category, date, note
        FROM transactions
        WHERE user_id = ?
        ORDER BY date DESC, created_at DESC
      `,
      [request.auth.userId],
    )

    response.json({
      profile: {
        fullName: request.auth.fullName,
        email: request.auth.email,
        membership: request.auth.membership,
      },
      financeState: {
        budget: Number(settings?.budget || 0),
        totalBalance: Number(settings?.total_balance || 0),
        transactions: transactions.map(mapTransactionRow),
      },
    })
  } catch (error) {
    response.status(error.statusCode || 500).json({ message: error.message })
  }
})

app.put('/api/profile', requireAuth, async (request, response) => {
  const fullName = request.body?.fullName?.trim()
  const email = normalizeEmail(request.body?.email || '')
  const membership = request.body?.membership || 'Basic Member'

  try {
    await pool.execute(
      `
        UPDATE users
        SET full_name = ?, email = ?, membership = ?
        WHERE id = ?
      `,
      [fullName, email, membership, request.auth.userId],
    )

    const [[user]] = await pool.execute(
      'SELECT id, full_name, email, membership FROM users WHERE id = ?',
      [request.auth.userId],
    )

    response.json({
      ...createAuthResponse(user),
      profile: {
        fullName: user.full_name,
        email: user.email,
        membership: user.membership,
      },
    })
  } catch (error) {
    response.status(error.statusCode || 500).json({ message: error.message })
  }
})

app.put('/api/settings', requireAuth, async (request, response) => {
  const { budget, totalBalance } = request.body

  try {
    await ensureUserFinanceState(request.auth.userId)
    await pool.execute(
      `
        UPDATE finance_settings
        SET budget = ?, total_balance = ?
        WHERE user_id = ?
      `,
      [Number(budget), Number(totalBalance), request.auth.userId],
    )

    response.json({
      financeState: {
        budget: Number(budget),
        totalBalance: Number(totalBalance),
      },
    })
  } catch (error) {
    response.status(error.statusCode || 500).json({ message: error.message })
  }
})

app.post('/api/transactions', requireAuth, async (request, response) => {
  const transaction = {
    ...request.body,
    id: request.body.id || randomUUID(),
    amount: Number(request.body.amount),
  }

  try {
    await pool.execute(
      `
        INSERT INTO transactions (id, user_id, amount, category, date, note)
        VALUES (?, ?, ?, ?, ?, ?)
      `,
      [
        transaction.id,
        request.auth.userId,
        transaction.amount,
        transaction.category,
        transaction.date,
        transaction.note,
      ],
    )

    response.status(201).json({ transaction })
  } catch (error) {
    response.status(error.statusCode || 500).json({ message: error.message })
  }
})

app.put('/api/transactions/:id', requireAuth, async (request, response) => {
  const transaction = {
    ...request.body,
    id: request.params.id,
    amount: Number(request.body.amount),
  }

  try {
    await pool.execute(
      `
        UPDATE transactions
        SET amount = ?, category = ?, date = ?, note = ?
        WHERE id = ? AND user_id = ?
      `,
      [
        transaction.amount,
        transaction.category,
        transaction.date,
        transaction.note,
        transaction.id,
        request.auth.userId,
      ],
    )

    response.json({ transaction })
  } catch (error) {
    response.status(error.statusCode || 500).json({ message: error.message })
  }
})

app.delete('/api/transactions/:id', requireAuth, async (request, response) => {
  try {
    await pool.execute('DELETE FROM transactions WHERE id = ? AND user_id = ?', [
      request.params.id,
      request.auth.userId,
    ])

    response.status(204).send()
  } catch (error) {
    response.status(error.statusCode || 500).json({ message: error.message })
  }
})

export default app
export { ensureSchema }
