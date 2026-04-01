import { CATEGORIES, DATE_RANGE_ALL, DEFAULT_BUDGET, STARTING_BALANCE } from './constants'
import { formatInputDate } from './formatters'

export const createInitialFinanceState = () => ({
  budget: DEFAULT_BUDGET,
  totalBalance: STARTING_BALANCE,
  transactions: [],
})

export const createEmptyTransaction = () => ({
  amount: '',
  category: CATEGORIES[0],
  date: formatInputDate(new Date()),
  note: '',
})

export const sortTransactionsByDate = (transactions) =>
  [...transactions].sort((left, right) => new Date(right.date) - new Date(left.date))

export const filterTransactions = (transactions, filters) =>
  transactions.filter((transaction) => {
    const matchesCategory =
      filters.category === 'All' || transaction.category === filters.category
    const matchesSearch =
      filters.search.trim().length === 0 ||
      `${transaction.note} ${transaction.category}`
        .toLowerCase()
        .includes(filters.search.toLowerCase())
    const matchesStart =
      !filters.startDate || new Date(transaction.date) >= new Date(filters.startDate)
    const matchesEnd =
      !filters.endDate || new Date(transaction.date) <= new Date(filters.endDate)

    return matchesCategory && matchesSearch && matchesStart && matchesEnd
  })

export const calculateMonthlySeries = (transactions) => {
  const map = new Map()

  transactions.forEach((transaction) => {
    const date = new Date(transaction.date)
    const key = `${date.getFullYear()}-${date.getMonth()}`
    const label = date.toLocaleString('en-IN', { month: 'short', year: '2-digit' })
    map.set(key, { label, total: (map.get(key)?.total ?? 0) + transaction.amount })
  })

  return [...map.entries()]
    .sort(([leftKey], [rightKey]) => (leftKey > rightKey ? 1 : -1))
    .slice(-6)
    .map(([, value]) => value)
}

export const calculateCategoryBreakdown = (transactions) =>
  CATEGORIES.map((category) => ({
    name: category,
    value: transactions
      .filter((transaction) => transaction.category === category)
      .reduce((sum, transaction) => sum + transaction.amount, 0),
  })).filter((item) => item.value > 0)

export const calculateTrendSeries = (transactions) => {
  const sorted = sortTransactionsByDate(transactions).reverse()
  let runningTotal = 0

  return sorted.map((transaction) => {
    runningTotal += transaction.amount

    return {
      date: new Date(transaction.date).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
      }),
      total: runningTotal,
    }
  })
}

export const calculateMonthlyComparison = (transactions) => {
  const now = new Date()
  const currentMonth = now.getMonth()
  const currentYear = now.getFullYear()
  const previousDate = new Date(currentYear, currentMonth - 1, 1)

  const currentTotal = transactions
    .filter((transaction) => {
      const date = new Date(transaction.date)
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear
    })
    .reduce((sum, transaction) => sum + transaction.amount, 0)

  const previousTotal = transactions
    .filter((transaction) => {
      const date = new Date(transaction.date)
      return (
        date.getMonth() === previousDate.getMonth() &&
        date.getFullYear() === previousDate.getFullYear()
      )
    })
    .reduce((sum, transaction) => sum + transaction.amount, 0)

  const delta =
    previousTotal === 0 ? 100 : ((currentTotal - previousTotal) / previousTotal) * 100

  return { currentTotal, previousTotal, delta }
}

export const getVisibleDateRangeLabel = (filters) => {
  if (!filters.startDate && !filters.endDate) {
    return DATE_RANGE_ALL
  }

  return `${filters.startDate || 'Start'} - ${filters.endDate || 'Today'}`
}
