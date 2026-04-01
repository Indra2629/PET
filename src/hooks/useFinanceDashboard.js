import { useCallback, useEffect, useMemo, useState } from 'react'
import { DEFAULT_PROFILE, DEFAULT_FILTERS, STORAGE_KEYS } from '../utils/constants'
import {
  calculateCategoryBreakdown,
  calculateMonthlyComparison,
  calculateMonthlySeries,
  calculateTrendSeries,
  createInitialFinanceState,
  filterTransactions,
  sortTransactionsByDate,
} from '../utils/finance'
import {
  createTransactionRequest,
  deleteTransactionRequest,
  fetchBootstrap,
  updateProfileRequest,
  updateSettingsRequest,
  updateTransactionRequest,
} from '../utils/api'

const isUnauthorizedError = (message) =>
  /sign in|session/i.test(message || '')

export const useFinanceDashboard = (authSession, onUnauthorized) => {
  const [financeState, setFinanceState] = useState(createInitialFinanceState())
  const [profile, setProfile] = useState(DEFAULT_PROFILE)
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [selectedTransaction, setSelectedTransaction] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [isOfflineMode, setIsOfflineMode] = useState(false)

  const activeEmail = authSession?.email || profile.email || DEFAULT_PROFILE.email || 'guest'
  const offlineTransactionsKey = `${STORAGE_KEYS.transactions}-${activeEmail}`
  const offlineProfileKey = `${STORAGE_KEYS.profile}-${activeEmail}`
  const persistOfflineFinanceState = useCallback((nextFinanceState) => {
    window.localStorage.setItem(
      offlineTransactionsKey,
      JSON.stringify(nextFinanceState),
    )
  }, [offlineTransactionsKey])

  const persistOfflineProfile = useCallback((nextProfile) => {
    window.localStorage.setItem(offlineProfileKey, JSON.stringify(nextProfile))
  }, [offlineProfileKey])

  const readOfflineFinanceState = useCallback(() => {
    try {
      const stored = window.localStorage.getItem(offlineTransactionsKey)
      return stored ? JSON.parse(stored) : createInitialFinanceState()
    } catch {
      return createInitialFinanceState()
    }
  }, [offlineTransactionsKey])

  const readOfflineProfile = useCallback(() => {
    try {
      const stored = window.localStorage.getItem(offlineProfileKey)
      return stored ? JSON.parse(stored) : DEFAULT_PROFILE
    } catch {
      return DEFAULT_PROFILE
    }
  }, [offlineProfileKey])

  const hydrateDashboard = useCallback(async () => {
    setIsLoading(true)
    setError('')

    try {
      const payload = await fetchBootstrap(authSession)
      setFinanceState(payload.financeState)
      setProfile(payload.profile)
      persistOfflineFinanceState(payload.financeState)
      persistOfflineProfile(payload.profile)
      setIsOfflineMode(false)
    } catch (requestError) {
      if (isUnauthorizedError(requestError.message)) {
        onUnauthorized?.()
        return
      }

      const offlineFinanceState = readOfflineFinanceState()
      const offlineProfile = readOfflineProfile()
      setFinanceState(offlineFinanceState)
      setProfile(offlineProfile)
      setIsOfflineMode(true)
      setError(
        'Backend unavailable. Changes will be saved locally until the API is reachable.',
      )
    } finally {
      setIsLoading(false)
    }
  }, [
    authSession,
    persistOfflineFinanceState,
    persistOfflineProfile,
    readOfflineFinanceState,
    readOfflineProfile,
    onUnauthorized,
  ])

  useEffect(() => {
    hydrateDashboard()
  }, [hydrateDashboard])

  const sortedTransactions = useMemo(
    () => sortTransactionsByDate(financeState.transactions),
    [financeState.transactions],
  )

  const filteredTransactions = useMemo(
    () => filterTransactions(sortedTransactions, filters),
    [filters, sortedTransactions],
  )

  const insights = useMemo(() => {
    const totalSpent = financeState.transactions.reduce(
      (sum, transaction) => sum + transaction.amount,
      0,
    )
    const monthly = calculateMonthlyComparison(financeState.transactions)

    return {
      totalBalance: financeState.totalBalance - totalSpent,
      monthly,
      monthlySeries: calculateMonthlySeries(financeState.transactions),
      categoryBreakdown: calculateCategoryBreakdown(filteredTransactions),
      trendSeries: calculateTrendSeries(filteredTransactions).slice(-8),
      recentTransactions: sortedTransactions.slice(0, 5),
      filteredSpend: filteredTransactions.reduce(
        (sum, transaction) => sum + transaction.amount,
        0,
      ),
      budgetUsage:
        monthly.currentTotal === 0 ? 0 : (monthly.currentTotal / financeState.budget) * 100,
    }
  }, [filteredTransactions, financeState, sortedTransactions])

  const upsertTransaction = async (transactionInput) => {
    const normalized = { ...transactionInput, amount: Number(transactionInput.amount) }

    setError('')

    try {
      if (isOfflineMode) {
        setFinanceState((currentState) => {
          const transactions = normalized.id
            ? currentState.transactions.map((currentTransaction) =>
                currentTransaction.id === normalized.id
                  ? normalized
                  : currentTransaction,
              )
            : [{ ...normalized, id: crypto.randomUUID() }, ...currentState.transactions]
          const nextState = { ...currentState, transactions }
          persistOfflineFinanceState(nextState)
          return nextState
        })
      } else if (normalized.id) {
        const { transaction } = await updateTransactionRequest(normalized, authSession)
        setFinanceState((currentState) => ({
          ...currentState,
          transactions: currentState.transactions.map((currentTransaction) =>
            currentTransaction.id === transaction.id ? transaction : currentTransaction,
          ),
        }))
      } else {
        const { transaction } = await createTransactionRequest(normalized, authSession)
        setFinanceState((currentState) => ({
          ...currentState,
          transactions: [transaction, ...currentState.transactions],
        }))
      }

      setSelectedTransaction(null)
      setIsFormOpen(false)
    } catch (requestError) {
      if (isUnauthorizedError(requestError.message)) {
        onUnauthorized?.()
        return
      }

      if (requestError.message === 'Backend unavailable') {
        setIsOfflineMode(true)
        setFinanceState((currentState) => {
          const transactions = normalized.id
            ? currentState.transactions.map((currentTransaction) =>
                currentTransaction.id === normalized.id ? normalized : currentTransaction,
              )
            : [{ ...normalized, id: crypto.randomUUID() }, ...currentState.transactions]
          const nextState = { ...currentState, transactions }
          persistOfflineFinanceState(nextState)
          return nextState
        })
        setSelectedTransaction(null)
        setIsFormOpen(false)
        setError('Backend unavailable. Your change was saved locally.')
        return
      }

      setError(
        isOfflineMode
          ? requestError.message
          : 'Could not save to the backend. Please check the API or database connection.',
      )
    }
  }

  const deleteTransaction = async (id) => {
    setError('')

    try {
      if (!isOfflineMode) {
        await deleteTransactionRequest(id, authSession)
      }
      setFinanceState((currentState) => {
        const nextState = {
          ...currentState,
          transactions: currentState.transactions.filter(
            (transaction) => transaction.id !== id,
          ),
        }
        if (isOfflineMode) {
          persistOfflineFinanceState(nextState)
        }
        return nextState
      })
    } catch (requestError) {
      if (isUnauthorizedError(requestError.message)) {
        onUnauthorized?.()
        return
      }

      if (requestError.message === 'Backend unavailable') {
        setIsOfflineMode(true)
        setFinanceState((currentState) => {
          const nextState = {
            ...currentState,
            transactions: currentState.transactions.filter(
              (transaction) => transaction.id !== id,
            ),
          }
          persistOfflineFinanceState(nextState)
          return nextState
        })
        setError('Backend unavailable. Your change was saved locally.')
        return
      }

      setError(
        isOfflineMode
          ? requestError.message
          : 'Could not delete from the backend. Please check the API or database connection.',
      )
    }
  }

  const updateBudget = async (budget) => {
    const nextBudget = Number(budget) || financeState.budget

    setError('')

    try {
      if (!isOfflineMode) {
        await updateSettingsRequest({
          budget: nextBudget,
          totalBalance: financeState.totalBalance,
        }, authSession)
      }
      setFinanceState((currentState) => {
        const nextState = {
          ...currentState,
          budget: nextBudget,
        }
        if (isOfflineMode) {
          persistOfflineFinanceState(nextState)
        }
        return nextState
      })
    } catch (requestError) {
      if (isUnauthorizedError(requestError.message)) {
        onUnauthorized?.()
        return
      }

      if (requestError.message === 'Backend unavailable') {
        setIsOfflineMode(true)
        setFinanceState((currentState) => {
          const nextState = {
            ...currentState,
            budget: nextBudget,
          }
          persistOfflineFinanceState(nextState)
          return nextState
        })
        setError('Backend unavailable. Your budget was saved locally.')
        return
      }

      setError(
        isOfflineMode
          ? requestError.message
          : 'Could not update the budget in the backend. Please check the API or database connection.',
      )
    }
  }

  const saveProfile = async (nextProfile) => {
    setError('')

    try {
      if (isOfflineMode) {
        setProfile(nextProfile)
        persistOfflineProfile(nextProfile)
        return nextProfile
      }

      const { profile: savedProfile } = await updateProfileRequest(nextProfile, authSession)
      setProfile(savedProfile)
      persistOfflineProfile(savedProfile)
      return savedProfile
    } catch (requestError) {
      if (isUnauthorizedError(requestError.message)) {
        onUnauthorized?.()
        throw requestError
      }

      if (requestError.message === 'Backend unavailable') {
        setIsOfflineMode(true)
        setProfile(nextProfile)
        persistOfflineProfile(nextProfile)
        setError('Backend unavailable. Your profile was saved locally.')
        return nextProfile
      }

      setError(
        isOfflineMode
          ? requestError.message
          : 'Could not update the profile in the backend. Please check the API or database connection.',
      )
      throw requestError
    }
  }

  return {
    financeState,
    profile,
    filters,
    filteredTransactions,
    insights,
    isFormOpen,
    selectedTransaction,
    isLoading,
    error,
    isOfflineMode,
    setFilters,
    setIsFormOpen,
    setSelectedTransaction,
    upsertTransaction,
    deleteTransaction,
    updateBudget,
    saveProfile,
    refreshDashboard: hydrateDashboard,
  }
}
