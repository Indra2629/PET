import { useEffect, useRef, useState } from 'react'
import { parseSmsTransaction } from '../utils/smsParser'

const LAST_SMS_FINGERPRINT_KEY = 'extrackk-last-sms-fingerprint'

const normalizeSmsPayload = (payload) => {
  if (typeof payload === 'string') {
    return {
      text: payload.trim(),
      fingerprint: payload.trim(),
    }
  }

  if (!payload || typeof payload !== 'object') {
    return null
  }

  const text = [payload.text, payload.body, payload.message]
    .find((value) => typeof value === 'string' && value.trim())
    ?.trim()

  if (!text) {
    return null
  }

  const fingerprint = [payload.id, payload.timestamp, text]
    .filter(Boolean)
    .join('::')

  return { text, fingerprint }
}

export const useSmsAutoImport = ({ onImport }) => {
  const [autoImportStatus, setAutoImportStatus] = useState(
    'Waiting for incoming SMS from an Android bridge.',
  )
  const [isBridgeConnected, setIsBridgeConnected] = useState(false)
  const lastFingerprintRef = useRef('')

  useEffect(() => {
    lastFingerprintRef.current =
      window.localStorage.getItem(LAST_SMS_FINGERPRINT_KEY) || ''
  }, [])

  useEffect(() => {
    let isDisposed = false

    const handleIncomingSms = async (payload) => {
      const normalizedPayload = normalizeSmsPayload(payload)

      if (!normalizedPayload?.text) {
        return
      }

      if (normalizedPayload.fingerprint === lastFingerprintRef.current) {
        return
      }

      lastFingerprintRef.current = normalizedPayload.fingerprint
      window.localStorage.setItem(LAST_SMS_FINGERPRINT_KEY, normalizedPayload.fingerprint)
      setIsBridgeConnected(true)

      const result = parseSmsTransaction(normalizedPayload.text)

      if (result.error) {
        if (!isDisposed) {
          setAutoImportStatus(`Incoming SMS ignored: ${result.error}`)
        }
        return
      }

      try {
        await onImport(result.transaction)

        if (!isDisposed) {
          setAutoImportStatus(
            `Auto-imported ${result.transaction.note} as ${result.transaction.category}.`,
          )
        }
      } catch {
        if (!isDisposed) {
          setAutoImportStatus('Incoming SMS was detected, but the transaction could not be saved.')
        }
      }
    }

    const handleCustomEvent = (event) => {
      handleIncomingSms(event.detail)
    }

    const handleWindowMessage = (event) => {
      const data = event.data

      if (data?.type !== 'EXTRACKK_SMS_RECEIVED') {
        return
      }

      handleIncomingSms(data.payload)
    }

    window.addEventListener('extrackk:sms-received', handleCustomEvent)
    window.addEventListener('message', handleWindowMessage)

    window.ExtrackkSmsBridge = {
      receiveSms: handleIncomingSms,
    }

    return () => {
      isDisposed = true
      window.removeEventListener('extrackk:sms-received', handleCustomEvent)
      window.removeEventListener('message', handleWindowMessage)

      if (window.ExtrackkSmsBridge?.receiveSms === handleIncomingSms) {
        delete window.ExtrackkSmsBridge
      }
    }
  }, [onImport])

  return {
    autoImportStatus,
    isBridgeConnected,
  }
}
