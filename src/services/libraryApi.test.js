import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server.js'
import {
  fetchBooksByGenre,
  fetchGenres,
  fetchUserLoans,
} from './libraryApi.js'

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('libraryApi (REST + GraphQL)', () => {
  it('fetches literary genres via REST GET /api/genres', async () => {
    const data = await fetchGenres()
    expect(data.genres).toContain('Realismo Mágico')
    expect(data.maxPerGenre).toBe(10)
  })

  it('fetches books filtered by genre via REST GET /api/books with max 10 cap', async () => {
    const data = await fetchBooksByGenre('Ciencia Ficción', 25)
    expect(data.genre).toBe('Ciencia Ficción')
    expect(data.books).toHaveLength(10)
  })

  it('fetches users and loaned books via GraphQL POST /graphql', async () => {
    const data = await fetchUserLoans()
    expect(data.loansSummary.totalUsersWithLoans).toBe(8)
    expect(data.loansSummary.totalActiveLoans).toBe(10)
    expect(data.loans).toHaveLength(10)
  })

  it('throws an error when REST /api/genres fails', async () => {
    server.use(
      http.get('/api/genres', () =>
        HttpResponse.json({ message: 'Error interno' }, { status: 500 })
      )
    )

    await expect(fetchGenres()).rejects.toThrow(
      'No fue posible cargar los géneros literarios.'
    )
  })

  it('throws an error when REST /api/books fails', async () => {
    server.use(
      http.get('/api/books', () =>
        HttpResponse.json({ message: 'Error interno' }, { status: 500 })
      )
    )

    await expect(fetchBooksByGenre('Realismo Mágico')).rejects.toThrow(
      'No fue posible cargar el catálogo de libros.'
    )
  })

  it('throws an error when GraphQL returns HTTP error or errors array', async () => {
    server.use(
      http.post('/graphql', () =>
        HttpResponse.json({ message: 'Bad Gateway' }, { status: 502 })
      )
    )
    await expect(fetchUserLoans()).rejects.toThrow(
      'No fue posible consultar los préstamos de usuarios.'
    )

    server.use(
      http.post('/graphql', () =>
        HttpResponse.json({
          errors: [{ message: 'Operación GraphQL no soportada' }],
        })
      )
    )
    await expect(fetchUserLoans()).rejects.toThrow(
      'Operación GraphQL no soportada'
    )
  })
})
