import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit'
import { fetchUserLoans } from '../services/libraryApi.js'

export const loadUserLoans = createAsyncThunk(
  'loans/loadUserLoans',
  async () => {
    return fetchUserLoans()
  }
)

export function parseLoanDate(dateStr) {
  const parts = String(dateStr || '').split('/')
  if (parts.length !== 3) return 0
  const [day, month, year] = parts.map(Number)
  return new Date(year, month - 1, day).getTime()
}

export const initialLoansState = {
  loans: [],
  summary: {
    totalUsersWithLoans: 0,
    totalActiveLoans: 0,
    upcomingReturnsCount: 0,
  },
  searchQuery: '',
  preFilteredUser: null,
  upcomingOnly: false,
  sortBy: 'default',
  sortOrder: 'asc',
  status: 'idle',
  error: null,
}

const loansSlice = createSlice({
  name: 'loans',
  initialState: initialLoansState,
  reducers: {
    setLoansSearchQuery(state, action) {
      state.searchQuery = action.payload
      if (!action.payload) {
        state.preFilteredUser = null
      }
    },
    setPreFilteredUser(state, action) {
      const userName = action.payload || ''
      state.preFilteredUser = userName || null
      state.searchQuery = userName
      state.upcomingOnly = false
    },
    setUpcomingOnly(state, action) {
      state.upcomingOnly = Boolean(action.payload)
    },
    setLoansSortBy(state, action) {
      state.sortBy = action.payload
    },
    setLoansSortOrder(state, action) {
      state.sortOrder = action.payload
    },
    toggleLoansSortOrder(state) {
      state.sortOrder = state.sortOrder === 'asc' ? 'desc' : 'asc'
    },
    clearLoansFilters(state) {
      state.searchQuery = ''
      state.preFilteredUser = null
      state.upcomingOnly = false
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadUserLoans.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(loadUserLoans.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.loans = action.payload?.loans || []
        state.summary = action.payload?.loansSummary || {
          totalUsersWithLoans: 0,
          totalActiveLoans: 0,
          upcomingReturnsCount: 0,
        }
      })
      .addCase(loadUserLoans.rejected, (state, action) => {
        state.status = 'failed'
        state.error =
          action.error?.message || 'Error al cargar los préstamos.'
      })
  },
})

export const {
  setLoansSearchQuery,
  setPreFilteredUser,
  setUpcomingOnly,
  setLoansSortBy,
  setLoansSortOrder,
  toggleLoansSortOrder,
  clearLoansFilters,
} = loansSlice.actions

export const selectAllLoans = (state) => state.loans.loans
export const selectLoansSummary = (state) => state.loans.summary
export const selectLoansSearchQuery = (state) => state.loans.searchQuery
export const selectPreFilteredUser = (state) => state.loans.preFilteredUser
export const selectUpcomingOnly = (state) => state.loans.upcomingOnly
export const selectLoansSortBy = (state) => state.loans.sortBy
export const selectLoansSortOrder = (state) => state.loans.sortOrder
export const selectLoansStatus = (state) => state.loans.status
export const selectLoansLoading = (state) => state.loans.status === 'loading'
export const selectLoansError = (state) => state.loans.error

export const selectFilteredAndSortedLoans = createSelector(
  [
    selectAllLoans,
    selectLoansSearchQuery,
    selectUpcomingOnly,
    selectLoansSortBy,
    selectLoansSortOrder,
  ],
  (loans, searchQuery, upcomingOnly, sortBy, sortOrder) => {
    const normalized = searchQuery.trim().toLowerCase()
    const compactQuery = normalized.replace(/-/g, '')

    const filtered = loans.filter((loan) => {
      if (upcomingOnly && !loan.isUpcomingReturn) {
        return false
      }
      if (!normalized) {
        return true
      }

      const compactIsbn = loan.book.isbn.toLowerCase().replace(/-/g, '')
      return (
        loan.user.name.toLowerCase().includes(normalized) ||
        loan.book.title.toLowerCase().includes(normalized) ||
        loan.book.author.toLowerCase().includes(normalized) ||
        loan.book.isbn.toLowerCase().includes(normalized) ||
        compactIsbn.includes(compactQuery)
      )
    })

    if (sortBy === 'default') {
      return filtered
    }

    const direction = sortOrder === 'desc' ? -1 : 1
    return [...filtered].sort((a, b) => {
      let comparison = 0
      if (sortBy === 'loanDate') {
        comparison = parseLoanDate(a.loanDate) - parseLoanDate(b.loanDate)
      } else if (sortBy === 'returnDate') {
        comparison = parseLoanDate(a.returnDate) - parseLoanDate(b.returnDate)
      } else if (sortBy === 'userName') {
        comparison = a.user.name.localeCompare(b.user.name, 'es', {
          sensitivity: 'base',
        })
      }
      return comparison * direction
    })
  }
)

export default loansSlice.reducer
