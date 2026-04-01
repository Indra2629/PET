export const downloadTransactionsCsv = (transactions) => {
  const headers = ['Amount', 'Category', 'Date', 'Note']
  const rows = transactions.map((transaction) => [
    transaction.amount,
    transaction.category,
    transaction.date,
    transaction.note,
  ])

  const csvContent = [headers, ...rows]
    .map((row) =>
      row
        .map((cell) => `"${String(cell).replaceAll('"', '""')}"`)
        .join(','),
    )
    .join('\n')

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = 'transactions.csv'
  link.click()

  URL.revokeObjectURL(url)
}
