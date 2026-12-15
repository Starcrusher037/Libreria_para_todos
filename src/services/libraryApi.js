import { MAX_BOOKS_PER_GENRE } from '../mocks/data.js'

const USER_LOANS_QUERY = `
  query GetUserLoans {
    loansSummary {
      totalUsersWithLoans
      totalActiveLoans
      upcomingReturnsCount
    }
    loans {
      id
      loanDate
      returnDate
      isUpcomingReturn
      user {
        id
        name
        initials
        avatarTone
      }
      book {
        id
        title
        author
        isbn
        genre
      }
    }
  }
`

export async function fetchGenres() {
  const response = await fetch('/api/genres')
  if (!response.ok) {
    throw new Error('No fue posible cargar los géneros literarios.')
  }
  return response.json()
}

export async function fetchBooksByGenre(genre, limit = MAX_BOOKS_PER_GENRE) {
  const safeLimit = Math.min(Number(limit) || MAX_BOOKS_PER_GENRE, MAX_BOOKS_PER_GENRE)
  const params = new URLSearchParams({
    genre,
    limit: String(safeLimit),
  })

  const response = await fetch(`/api/books?${params.toString()}`)
  if (!response.ok) {
    throw new Error('No fue posible cargar el catálogo de libros.')
  }

  const data = await response.json()
  return {
    ...data,
    books: Array.isArray(data.books)
      ? data.books.slice(0, MAX_BOOKS_PER_GENRE)
      : [],
  }
}

export async function fetchUserLoans() {
  const response = await fetch('/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      operationName: 'GetUserLoans',
      query: USER_LOANS_QUERY,
    }),
  })

  if (!response.ok) {
    throw new Error('No fue posible consultar los préstamos de usuarios.')
  }

  const payload = await response.json()
  if (payload.errors?.length) {
    throw new Error(payload.errors[0].message || 'Error en la consulta GraphQL.')
  }

  return payload.data
}
