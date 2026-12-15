import { http, HttpResponse } from 'msw'
import {
  GENRES,
  MAX_BOOKS_PER_GENRE,
  getBooksByGenre,
  getLoansWithDetails,
} from './data.js'

export const handlers = [
  // REST: listado de géneros literarios disponibles
  http.get('/api/genres', () => {
    return HttpResponse.json({
      genres: GENRES,
      maxPerGenre: MAX_BOOKS_PER_GENRE,
    })
  }),

  // REST: libros filtrados por género (máximo 10 por género)
  http.get('/api/books', ({ request }) => {
    const url = new URL(request.url)
    const genre = url.searchParams.get('genre') || GENRES[0]
    const limit = url.searchParams.get('limit') || MAX_BOOKS_PER_GENRE

    const payload = getBooksByGenre(genre, limit)
    return HttpResponse.json(payload)
  }),

  // GraphQL: consulta de usuarios y libros prestados
  http.post('/graphql', async ({ request }) => {
    const body = await request.json()
    const query = body?.query || ''
    const operationName = body?.operationName || ''

    if (
      operationName === 'GetUserLoans' ||
      query.includes('GetUserLoans') ||
      query.includes('loans')
    ) {
      const data = getLoansWithDetails()
      return HttpResponse.json({ data })
    }

    return HttpResponse.json(
      {
        errors: [{ message: 'Operación GraphQL no soportada en el mock.' }],
      },
      { status: 400 }
    )
  }),
]
