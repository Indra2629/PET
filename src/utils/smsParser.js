import { formatInputDate } from './formatters'

const CATEGORY_KEYWORDS = {
  Food: ['swiggy', 'zomato', 'blinkit', 'zepto', 'restaurant', 'cafe', 'food'],
  Travel: ['uber', 'ola', 'irctc', 'metro', 'rapido', 'airlines', 'flight', 'travel'],
  Shopping: ['amazon', 'flipkart', 'myntra', 'ajio', 'meesho', 'store', 'shopping'],
  Bills: ['electricity', 'water', 'gas', 'internet', 'wifi', 'broadband', 'bill', 'recharge'],
}

const DEBIT_HINTS = ['debited', 'spent', 'purchase', 'paid', 'payment', 'sent', 'txn of']

const extractAmount = (message) => {
  const matches = message.match(
    /(?:rs\.?|inr|₹)\s?([0-9,]+(?:\.\d{1,2})?)|([0-9,]+(?:\.\d{1,2})?)\s?(?:rs\.?|inr|₹)/i,
  )

  const rawAmount = matches?.[1] || matches?.[2]
  return rawAmount ? Number(rawAmount.replaceAll(',', '')) : null
}

const extractMerchant = (message) => {
  const patterns = [
    /(?:for|at|to)\s+([a-z0-9&.\- ]{2,40})/i,
    /merchant\s+([a-z0-9&.\- ]{2,40})/i,
  ]

  for (const pattern of patterns) {
    const match = message.match(pattern)
    if (match?.[1]) {
      return match[1]
        .replace(/\s+(using|on|via|from).*$/i, '')
        .trim()
        .replace(/\.$/, '')
    }
  }

  return 'Card payment'
}

const detectCategory = (merchant, message) => {
  const haystack = `${merchant} ${message}`.toLowerCase()

  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some((keyword) => haystack.includes(keyword))) {
      return category
    }
  }

  return 'Others'
}

export const parseSmsTransaction = (smsText) => {
  const message = smsText.trim()

  if (!message) {
    return {
      error: 'Paste an SMS message first.',
    }
  }

  const looksLikeDebit = DEBIT_HINTS.some((hint) => message.toLowerCase().includes(hint))

  if (!looksLikeDebit) {
    return {
      error: 'This message does not look like a debit/payment SMS.',
    }
  }

  const amount = extractAmount(message)

  if (!amount) {
    return {
      error: 'Could not detect an amount from this SMS.',
    }
  }

  const merchant = extractMerchant(message)
  const category = detectCategory(merchant, message)

  return {
    transaction: {
      amount,
      category,
      date: formatInputDate(new Date()),
      note: merchant,
    },
  }
}
