import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import catalogReducer, {
  clearCatalogSearch,
  clearSelectedBook,
  initialCatalogState,
  loadBooksByGenre,
  loadGenres,
  selectFilteredBooks,
  setCatalogSearchQuery,
  setSelectedBook,
  setSelectedGenre,
} from './catalogSlice.js'
import { setupStore } from './store.js'

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('catalogSlice', () => {
  it('returns the initial state', () => {
    expect(catalogReducer(undefined, { type: 'unknown' })).toEqual(
      initialCatalogState
    )
  })

  it('handles genre selection, search query, and selected book reducers', () => {
    const sampleBook = {
      id: 'b1',
      title: 'Cien años de soledad',
      author: 'Gabriel García Márquez',
      isbn: '978-84-376-0494-7',
      genre: 'Realismo Mágico',
    }

    let state = catalogReducer(initialCatalogState, setSelectedBook(sampleBook))
    expect(state.selectedBook).toEqual(sampleBook)

    state = catalogReducer(state, setCatalogSearchQuery('Gabriel'))
    expect(state.searchQuery).toBe('Gabriel')

    state = catalogReducer(state, clearCatalogSearch())
    expect(state.searchQuery).toBe('')

    state = catalogReducer(state, setCatalogSearchQuery('Soledad'))
    state = catalogReducer(state, setSelectedBook(sampleBook))
    state = catalogReducer(state, setSelectedGenre('Ciencia Ficción'))
    expect(state.selectedGenre).toBe('Ciencia Ficción')
    expect(state.searchQuery).toBe('')
    expect(state.selectedBook).toBeNull()

    state = catalogReducer(state, setSelectedBook(sampleBook))
    state = catalogReducer(state, clearSelectedBook())
    expect(state.selectedBook).toBeNull()
  })

  it('filters loaded books by title, author, or ISBN (with or without hyphens)', () => {
    const books = [
      {
        id: 'b1',
        title: 'Cien años de soledad',
        author: 'Gabriel García Márquez',
        isbn: '978-84-376-0494-7',
      },
      {
        id: 'b2',
        title: 'La casa de los espíritus',
        author: 'Isabel Allende',
        isbn: '978-84-013-5283-6',
      },
    ]

    const makeRootState = (searchQuery) => ({
      catalog: { ...initialCatalogState, books, searchQuery },
    })

    expect(selectFilteredBooks(makeRootState(''))).toHaveLength(2)
    expect(selectFilteredBooks(makeRootState('soledad'))).toHaveLength(1)
    expect(selectFilteredBooks(makeRootState('Allende'))).toHaveLength(1)
    expect(selectFilteredBooks(makeRootState('978-84-376-0494-7'))).toHaveLength(1)
    expect(selectFilteredBooks(makeRootState('9788401352836'))).toHaveLength(1)
  })

  it('loads genres and books via createAsyncThunk and caps books at 10 per genre', async () => {
    const store = setupStore()

    await store.dispatch(loadGenres())
    let state = store.getState().catalog
    expect(state.genres).toContain('Realismo Mágico')
    expect(state.selectedGenre).toBe('Realismo Mágico')

    await store.dispatch(loadBooksByGenre('Ciencia Ficción'))
    state = store.getState().catalog
    expect(state.books).toHaveLength(10)
    expect(state.error).toBeNull()
  })

  it('caps books to 10 even if REST payload returns more than 10 items', async () => {
    server.use(
      http.get('/api/books', () =>
        HttpResponse.json({
          genre: 'Ciencia Ficción',
          books: Array.from({ length: 14 }, (_, idx) => ({
            id: `extra-${idx}`,
            title: `Libro ${idx}`,
            author: 'Autor',
            isbn: `978-00-000-0000-${idx}`,
            genre: 'Ciencia Ficción',
            availableCopies: 1,
            loanedCopies: 0,
            borrowers: [],
          })),
        })
      )
    )

    const store = setupStore()
    await store.dispatch(loadBooksByGenre('Ciencia Ficción'))
    expect(store.getState().catalog.books).toHaveLength(10)
  })

  it('stores error messages when REST thunks fail', async () => {
    server.use(
      http.get('/api/genres', () =>
        HttpResponse.json({ message: 'Error' }, { status: 500 })
      ),
      http.get('/api/books', () =>
        HttpResponse.json({ message: 'Error' }, { status: 500 })
      )
    )

    const store = setupStore()
    await store.dispatch(loadGenres())
    expect(store.getState().catalog.error).toBe(
      'No fue posible cargar los géneros literarios.'
    )

    await store.dispatch(loadBooksByGenre('Realismo Mágico'))
    expect(store.getState().catalog.error).toBe(
      'No fue posible cargar el catálogo de libros.'
    )
  })
})
