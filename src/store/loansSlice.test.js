import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import loansReducer, {
  clearLoansFilters,
  initialLoansState,
  loadUserLoans,
  parseLoanDate,
  selectFilteredAndSortedLoans,
  setLoansSearchQuery,
  setLoansSortBy,
  setLoansSortOrder,
  setPreFilteredUser,
  setUpcomingOnly,
  toggleLoansSortOrder,
} from './loansSlice.js'
import { setupStore } from './store.js'

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

const SAMPLE_LOANS = [
  {
    id: 'l1',
    loanDate: '05/12/2026',
    returnDate: '19/12/2026',
    isUpcomingReturn: false,
    user: { id: 'u1', name: 'Camila Mendoza', initials: 'CM', avatarTone: 'orange' },
    book: {
      id: 'b5',
      title: 'El amor en los tiempos del cólera',
      author: 'Gabriel García Márquez',
      isbn: '978-84-975-9220-8',
      genre: 'Realismo Mágico',
    },
  },
  {
    id: 'l2',
    loanDate: '01/12/2026',
    returnDate: '15/12/2026',
    isUpcomingReturn: true,
    user: { id: 'u2', name: 'Mateo Rojas', initials: 'MR', avatarTone: 'sky' },
    book: {
      id: 'b1',
      title: 'Cien años de soledad',
      author: 'Gabriel García Márquez',
      isbn: '978-84-376-0494-7',
      genre: 'Realismo Mágico',
    },
  },
  {
    id: 'l3',
    loanDate: '03/12/2026',
    returnDate: '17/12/2026',
    isUpcomingReturn: true,
    user: { id: 'u3', name: 'Ana Silva', initials: 'AS', avatarTone: 'orange' },
    book: {
      id: 'b7',
      title: 'Dune',
      author: 'Frank Herbert',
      isbn: '978-84-975-9682-4',
      genre: 'Ciencia Ficción',
    },
  },
]

describe('loansSlice', () => {
  it('returns the initial state', () => {
    expect(loansReducer(undefined, { type: 'unknown' })).toEqual(
      initialLoansState
    )
  })

  it('parses DD/MM/YYYY dates and handles invalid strings safely', () => {
    expect(parseLoanDate('01/12/2026')).toBeLessThan(parseLoanDate('15/12/2026'))
    expect(parseLoanDate('invalid')).toBe(0)
  })

  it('handles filter, pre-filtered user, sort, and clear reducers', () => {
    let state = loansReducer(initialLoansState, setUpcomingOnly(true))
    expect(state.upcomingOnly).toBe(true)

    state = loansReducer(state, setPreFilteredUser('Camila Mendoza'))
    expect(state.preFilteredUser).toBe('Camila Mendoza')
    expect(state.searchQuery).toBe('Camila Mendoza')
    expect(state.upcomingOnly).toBe(false)

    state = loansReducer(state, setLoansSearchQuery(''))
    expect(state.preFilteredUser).toBeNull()
    expect(state.searchQuery).toBe('')

    state = loansReducer(state, setPreFilteredUser('Mateo Rojas'))
    state = loansReducer(state, setUpcomingOnly(true))
    state = loansReducer(state, clearLoansFilters())
    expect(state.preFilteredUser).toBeNull()
    expect(state.searchQuery).toBe('')
    expect(state.upcomingOnly).toBe(false)

    state = loansReducer(state, setLoansSortBy('returnDate'))
    expect(state.sortBy).toBe('returnDate')
    expect(state.sortOrder).toBe('asc')

    state = loansReducer(state, toggleLoansSortOrder())
    expect(state.sortOrder).toBe('desc')

    state = loansReducer(state, setLoansSortOrder('asc'))
    expect(state.sortOrder).toBe('asc')
  })

  it('filters by search term and upcomingOnly, and sorts by loanDate, returnDate, and userName', () => {
    const makeRootState = (overrides) => ({
      loans: { ...initialLoansState, loans: SAMPLE_LOANS, ...overrides },
    })

    // Default preserves original order
    expect(
      selectFilteredAndSortedLoans(makeRootState({})).map((l) => l.id)
    ).toEqual(['l1', 'l2', 'l3'])

    // Filter upcoming only
    expect(
      selectFilteredAndSortedLoans(makeRootState({ upcomingOnly: true })).map(
        (l) => l.id
      )
    ).toEqual(['l2', 'l3'])

    // Filter by user, book title, author, and compact ISBN
    expect(
      selectFilteredAndSortedLoans(makeRootState({ searchQuery: 'Herbert' })).map(
        (l) => l.id
      )
    ).toEqual(['l3'])
    expect(
      selectFilteredAndSortedLoans(makeRootState({ searchQuery: '9788437604947' })).map(
        (l) => l.id
      )
    ).toEqual(['l2'])

    // Sort by loanDate asc and desc
    expect(
      selectFilteredAndSortedLoans(
        makeRootState({ sortBy: 'loanDate', sortOrder: 'asc' })
      ).map((l) => l.id)
    ).toEqual(['l2', 'l3', 'l1'])

    expect(
      selectFilteredAndSortedLoans(
        makeRootState({ sortBy: 'loanDate', sortOrder: 'desc' })
      ).map((l) => l.id)
    ).toEqual(['l1', 'l3', 'l2'])

    // Sort by returnDate asc
    expect(
      selectFilteredAndSortedLoans(
        makeRootState({ sortBy: 'returnDate', sortOrder: 'asc' })
      ).map((l) => l.id)
    ).toEqual(['l2', 'l3', 'l1'])

    // Sort by userName asc and desc
    expect(
      selectFilteredAndSortedLoans(
        makeRootState({ sortBy: 'userName', sortOrder: 'asc' })
      ).map((l) => l.user.name)
    ).toEqual(['Ana Silva', 'Camila Mendoza', 'Mateo Rojas'])

    expect(
      selectFilteredAndSortedLoans(
        makeRootState({ sortBy: 'userName', sortOrder: 'desc' })
      ).map((l) => l.user.name)
    ).toEqual(['Mateo Rojas', 'Camila Mendoza', 'Ana Silva'])
  })

  it('loads user loans via GraphQL thunk and handles rejection', async () => {
    const store = setupStore()
    await store.dispatch(loadUserLoans())

    const state = store.getState().loans
    expect(state.status).toBe('succeeded')
    expect(state.loans).toHaveLength(10)
    expect(state.summary.totalUsersWithLoans).toBe(8)

    server.use(
      http.post('/graphql', () =>
        HttpResponse.json({ message: 'Error' }, { status: 500 })
      )
    )

    const errorStore = setupStore()
    await errorStore.dispatch(loadUserLoans())
    expect(errorStore.getState().loans.status).toBe('failed')
    expect(errorStore.getState().loans.error).toBe(
      'No fue posible consultar los préstamos de usuarios.'
    )
  })
})
