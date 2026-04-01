export const CATEGORIES = ['Food', 'Travel', 'Shopping', 'Bills', 'Others']

export const CATEGORY_STYLES = {
  Food: {
    bg: 'bg-amber-100',
    text: 'text-amber-700',
  },
  Travel: {
    bg: 'bg-sky-100',
    text: 'text-sky-700',
  },
  Shopping: {
    bg: 'bg-pink-100',
    text: 'text-pink-700',
  },
  Bills: {
    bg: 'bg-emerald-100',
    text: 'text-emerald-700',
  },
  Others: {
    bg: 'bg-slate-200',
    text: 'text-slate-700',
  },
}

export const STORAGE_KEYS = {
  transactions: 'pfd-transactions',
  theme: 'pfd-theme',
  profile: 'pfd-profile',
  auth: 'pfd-auth',
  authUser: 'pfd-auth-user',
  authToken: 'pfd-auth-token',
}

export const DEFAULT_FILTERS = {
  category: 'All',
  search: '',
  startDate: '',
  endDate: '',
}

export const DEFAULT_BUDGET = 0
export const STARTING_BALANCE = 0
export const DATE_RANGE_ALL = 'All time'

export const MEMBERSHIP_OPTIONS = ['Basic Member', 'Premium Member', 'Gold Member', 'Platinum Member']

export const DEFAULT_PROFILE = {
  fullName: '',
  email: '',
  membership: 'Basic Member',
}
