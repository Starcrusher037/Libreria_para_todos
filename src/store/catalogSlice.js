import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit'
import { MAX_BOOKS_PER_GENRE } from '../mocks/data.js'
import { fetchBooksByGenre, fetchGenres } from '../services/libraryApi.js'

export const loadGenres = createAsyncThunk('catalog/loadGenres', async () => {
  return fetchGenres()
})

export const loadBooksByGenre = createAsyncThunk(
  'catalog/loadBooksByGenre',
  async (genre) => {
    return fetchBooksByGenre(genre, MAX_BOOKS_PER_GENRE)
  }
)

export const initialCatalogState = {
  genres: [],
  selectedGenre: '',
  books: [],
  searchQuery: '',
  selectedBook: null,
  genresStatus: 'idle',
  booksStatus: 'idle',
  error: null,
}

const catalogSlice = createSlice({
  name: 'catalog',
  initialState: initialCatalogState,
  reducers: {
    setSelectedGenre(state, action) {
      state.selectedGenre = action.payload
      state.searchQuery = ''
      state.selectedBook = null
      state.error = null
    },
    setCatalogSearchQuery(state, action) {
      state.searchQuery = action.payload
    },
    clearCatalogSearch(state) {
      state.searchQuery = ''
    },
    setSelectedBook(state, action) {
      state.selectedBook = action.payload
    },
    clearSelectedBook(state) {
      state.selectedBook = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadGenres.pending, (state) => {
        state.genresStatus = 'loading'
        state.error = null
      })
      .addCase(loadGenres.fulfilled, (state, action) => {
        state.genresStatus = 'succeeded'
        const genres = Array.isArray(action.payload?.genres)
          ? action.payload.genres
          : []
        state.genres = genres
        if (!state.selectedGenre && genres.length > 0) {
          state.selectedGenre = genres[0]
        }
      })
      .addCase(loadGenres.rejected, (state, action) => {
        state.genresStatus = 'failed'
        state.error =
          action.error?.message || 'Error al cargar los géneros literarios.'
      })
      .addCase(loadBooksByGenre.pending, (state) => {
        state.booksStatus = 'loading'
        state.error = null
      })
      .addCase(loadBooksByGenre.fulfilled, (state, action) => {
        state.booksStatus = 'succeeded'
        const books = Array.isArray(action.payload?.books)
          ? action.payload.books.slice(0, MAX_BOOKS_PER_GENRE)
          : []
        state.books = books
      })
      .addCase(loadBooksByGenre.rejected, (state, action) => {
        state.booksStatus = 'failed'
        state.error =
          action.error?.message || 'Error al cargar el catálogo de libros.'
      })
  },
})

export const {
  setSelectedGenre,
  setCatalogSearchQuery,
  clearCatalogSearch,
  setSelectedBook,
  clearSelectedBook,
} = catalogSlice.actions

export const selectCatalogGenres = (state) => state.catalog.genres
export const selectSelectedGenre = (state) => state.catalog.selectedGenre
export const selectCatalogBooks = (state) => state.catalog.books
export const selectCatalogSearchQuery = (state) => state.catalog.searchQuery
export const selectSelectedBook = (state) => state.catalog.selectedBook
export const selectCatalogGenresStatus = (state) => state.catalog.genresStatus
export const selectCatalogError = (state) => state.catalog.error

export const selectCatalogLoading = (state) =>
  state.catalog.genresStatus === 'loading' ||
  state.catalog.booksStatus === 'loading' ||
  (state.catalog.genresStatus === 'succeeded' &&
    Boolean(state.catalog.selectedGenre) &&
    state.catalog.booksStatus === 'idle')

export const selectFilteredBooks = createSelector(
  [selectCatalogBooks, selectCatalogSearchQuery],
  (books, searchQuery) => {
    const normalized = searchQuery.trim().toLowerCase()
    if (!normalized) return books

    const compactQuery = normalized.replace(/-/g, '')
    return books.filter((book) => {
      const compactIsbn = book.isbn.toLowerCase().replace(/-/g, '')
      return (
        book.title.toLowerCase().includes(normalized) ||
        book.author.toLowerCase().includes(normalized) ||
        book.isbn.toLowerCase().includes(normalized) ||
        compactIsbn.includes(compactQuery)
      )
    })
  }
)

export default catalogSlice.reducer
