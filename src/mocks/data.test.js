import {
  BOOKS,
  GENRES,
  MAX_BOOKS_PER_GENRE,
  getBooksByGenre,
  getLoansWithDetails,
} from './data.js'

describe('Mock library dataset helpers', () => {
  it('exposes the five literary genres', () => {
    expect(GENRES).toEqual([
      'Realismo Mágico',
      'Ciencia Ficción',
      'Novela Histórica',
      'Misterio y Policial',
      'Ensayo y Poesía',
    ])
  })

  it('returns Realismo Mágico books with accurate borrower details', () => {
    const result = getBooksByGenre('Realismo Mágico')
    expect(result.books).toHaveLength(6)
    expect(result.totalInGenre).toBe(6)

    const cienAnos = result.books.find(
      (book) => book.title === 'Cien años de soledad'
    )
    expect(cienAnos.availableCopies).toBe(3)
    expect(cienAnos.loanedCopies).toBe(2)
    expect(cienAnos.borrowers.map((b) => b.name)).toEqual([
      'Camila Mendoza',
      'Mateo Rojas',
    ])
  })

  it('enforces a maximum of 10 books per genre even if collection has more', () => {
    const sciFiInCollection = BOOKS.filter(
      (book) => book.genre === 'Ciencia Ficción'
    )
    expect(sciFiInCollection.length).toBeGreaterThan(MAX_BOOKS_PER_GENRE)

    const result = getBooksByGenre('Ciencia Ficción', 50)
    expect(result.limit).toBe(10)
    expect(result.totalInGenre).toBe(12)
    expect(result.books).toHaveLength(10)
  })

  it('returns up to 10 books when no genre filter is passed', () => {
    const result = getBooksByGenre('')
    expect(result.genre).toBe('Todos')
    expect(result.books).toHaveLength(10)
  })

  it('returns detailed loans and summary metrics', () => {
    const result = getLoansWithDetails()
    expect(result.loansSummary).toEqual({
      totalUsersWithLoans: 8,
      totalActiveLoans: 10,
      upcomingReturnsCount: 4,
    })
    expect(result.loans).toHaveLength(10)
    expect(result.loans[0]).toMatchObject({
      loanDate: '02/12/2026',
      returnDate: '16/12/2026',
      user: { name: 'Camila Mendoza', initials: 'CM' },
      book: {
        title: 'Cien años de soledad',
        author: 'Gabriel García Márquez',
        isbn: '978-84-376-0494-7',
      },
    })
  })
})
