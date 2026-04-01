import { createHmac, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'

const encodeBase64Url = (value) => Buffer.from(value).toString('base64url')
const decodeBase64Url = (value) => Buffer.from(value, 'base64url').toString('utf8')
const getTokenSecret = () => process.env.AUTH_TOKEN_SECRET || 'change-this-secret-in-production'

export const hashPassword = (password) => {
  const salt = randomBytes(16).toString('hex')
  const derivedKey = scryptSync(password, salt, 64).toString('hex')
  return `${salt}:${derivedKey}`
}

export const verifyPassword = (password, storedHash) => {
  if (!storedHash || !storedHash.includes(':')) {
    return false
  }

  const [salt, expectedHash] = storedHash.split(':')
  const actualHash = scryptSync(password, salt, 64)
  const expectedBuffer = Buffer.from(expectedHash, 'hex')

  if (actualHash.length !== expectedBuffer.length) {
    return false
  }

  return timingSafeEqual(actualHash, expectedBuffer)
}

export const signAuthToken = (payload) => {
  const encodedPayload = encodeBase64Url(JSON.stringify(payload))
  const signature = createHmac('sha256', getTokenSecret())
    .update(encodedPayload)
    .digest('base64url')

  return `${encodedPayload}.${signature}`
}

export const verifyAuthToken = (token) => {
  if (!token || !token.includes('.')) {
    return null
  }

  const [encodedPayload, signature] = token.split('.')
  const expectedSignature = createHmac('sha256', getTokenSecret())
    .update(encodedPayload)
    .digest('base64url')

  if (signature !== expectedSignature) {
    return null
  }

  try {
    return JSON.parse(decodeBase64Url(encodedPayload))
  } catch {
    return null
  }
}
