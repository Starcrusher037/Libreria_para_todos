export const MAX_BOOKS_PER_GENRE = 10

export const GENRES = [
  'Realismo Mágico',
  'Ciencia Ficción',
  'Novela Histórica',
  'Misterio y Policial',
  'Ensayo y Poesía',
]

export const USERS = [
  { id: 'u1', name: 'Camila Mendoza', initials: 'CM', avatarTone: 'orange' },
  { id: 'u2', name: 'Mateo Rojas', initials: 'MR', avatarTone: 'sky' },
  { id: 'u3', name: 'Valentina Paredes', initials: 'VP', avatarTone: 'orange' },
  { id: 'u4', name: 'Diego Fuentes', initials: 'DF', avatarTone: 'sky' },
  { id: 'u5', name: 'Sofía Navarro', initials: 'SN', avatarTone: 'orange' },
  { id: 'u6', name: 'Andrés Herrera', initials: 'AH', avatarTone: 'sky' },
  { id: 'u7', name: 'Lucía Morales', initials: 'LM', avatarTone: 'orange' },
  { id: 'u8', name: 'Javier Castro', initials: 'JC', avatarTone: 'sky' },
]

export const BOOKS = [
  // Realismo Mágico (6 libros - coincide con la vista de referencia)
  {
    id: 'b1',
    title: 'Cien años de soledad',
    author: 'Gabriel García Márquez',
    isbn: '978-84-376-0494-7',
    genre: 'Realismo Mágico',
    availableCopies: 3,
  },
  {
    id: 'b2',
    title: 'La casa de los espíritus',
    author: 'Isabel Allende',
    isbn: '978-84-013-5283-6',
    genre: 'Realismo Mágico',
    availableCopies: 2,
  },
  {
    id: 'b3',
    title: 'Pedro Páramo',
    author: 'Juan Rulfo',
    isbn: '978-84-376-0412-1',
    genre: 'Realismo Mágico',
    availableCopies: 4,
  },
  {
    id: 'b4',
    title: 'Como agua para chocolate',
    author: 'Laura Esquivel',
    isbn: '978-84-204-2816-1',
    genre: 'Realismo Mágico',
    availableCopies: 1,
  },
  {
    id: 'b5',
    title: 'El amor en los tiempos del cólera',
    author: 'Gabriel García Márquez',
    isbn: '978-84-975-9220-8',
    genre: 'Realismo Mágico',
    availableCopies: 3,
  },
  {
    id: 'b6',
    title: 'El reino de este mundo',
    author: 'Alejo Carpentier',
    isbn: '978-84-322-1452-3',
    genre: 'Realismo Mágico',
    availableCopies: 3,
  },

  // Ciencia Ficción (12 libros en colección para validar el límite máximo de 10 por género)
  {
    id: 'b7',
    title: 'Dune',
    author: 'Frank Herbert',
    isbn: '978-84-975-9682-4',
    genre: 'Ciencia Ficción',
    availableCopies: 4,
  },
  {
    id: 'b8',
    title: 'Fundación',
    author: 'Isaac Asimov',
    isbn: '978-84-975-9924-5',
    genre: 'Ciencia Ficción',
    availableCopies: 5,
  },
  {
    id: 'b9',
    title: '1984',
    author: 'George Orwell',
    isbn: '978-84-998-9094-4',
    genre: 'Ciencia Ficción',
    availableCopies: 3,
  },
  {
    id: 'b10',
    title: 'Un mundo feliz',
    author: 'Aldous Huxley',
    isbn: '978-84-975-9425-7',
    genre: 'Ciencia Ficción',
    availableCopies: 2,
  },
  {
    id: 'b11',
    title: 'Fahrenheit 451',
    author: 'Ray Bradbury',
    isbn: '978-84-975-9440-0',
    genre: 'Ciencia Ficción',
    availableCopies: 4,
  },
  {
    id: 'b12',
    title: 'Neuromante',
    author: 'William Gibson',
    isbn: '978-84-450-7648-4',
    genre: 'Ciencia Ficción',
    availableCopies: 2,
  },
  {
    id: 'b13',
    title: 'El problema de los tres cuerpos',
    author: 'Cixin Liu',
    isbn: '978-84-666-5973-4',
    genre: 'Ciencia Ficción',
    availableCopies: 3,
  },
  {
    id: 'b14',
    title: 'Solaris',
    author: 'Stanisław Lem',
    isbn: '978-84-173-4782-6',
    genre: 'Ciencia Ficción',
    availableCopies: 2,
  },
  {
    id: 'b15',
    title: 'Crónicas marcianas',
    author: 'Ray Bradbury',
    isbn: '978-84-450-7621-7',
    genre: 'Ciencia Ficción',
    availableCopies: 5,
  },
  {
    id: 'b16',
    title: 'La mano izquierda de la oscuridad',
    author: 'Ursula K. Le Guin',
    isbn: '978-84-450-0745-7',
    genre: 'Ciencia Ficción',
    availableCopies: 3,
  },
  {
    id: 'b17',
    title: 'El juego de Ender',
    author: 'Orson Scott Card',
    isbn: '978-84-666-5880-5',
    genre: 'Ciencia Ficción',
    availableCopies: 4,
  },
  {
    id: 'b18',
    title: 'Yo, robot',
    author: 'Isaac Asimov',
    isbn: '978-84-350-2104-3',
    genre: 'Ciencia Ficción',
    availableCopies: 3,
  },

  // Novela Histórica
  {
    id: 'b19',
    title: 'El nombre de la rosa',
    author: 'Umberto Eco',
    isbn: '978-84-975-9258-1',
    genre: 'Novela Histórica',
    availableCopies: 4,
  },
  {
    id: 'b20',
    title: 'Los pilares de la Tierra',
    author: 'Ken Follett',
    isbn: '978-84-013-2851-0',
    genre: 'Novela Histórica',
    availableCopies: 3,
  },
  {
    id: 'b21',
    title: 'Yo, Claudio',
    author: 'Robert Graves',
    isbn: '978-84-206-7401-8',
    genre: 'Novela Histórica',
    availableCopies: 2,
  },
  {
    id: 'b22',
    title: 'Memorias de Adriano',
    author: 'Marguerite Yourcenar',
    isbn: '978-84-350-1567-7',
    genre: 'Novela Histórica',
    availableCopies: 3,
  },
  {
    id: 'b23',
    title: 'La catedral del mar',
    author: 'Ildefonso Falcones',
    isbn: '978-84-990-8320-9',
    genre: 'Novela Histórica',
    availableCopies: 5,
  },

  // Misterio y Policial
  {
    id: 'b24',
    title: 'El sabueso de los Baskerville',
    author: 'Arthur Conan Doyle',
    isbn: '978-84-910-5032-2',
    genre: 'Misterio y Policial',
    availableCopies: 3,
  },
  {
    id: 'b25',
    title: 'Asesinato en el Orient Express',
    author: 'Agatha Christie',
    isbn: '978-84-670-4538-3',
    genre: 'Misterio y Policial',
    availableCopies: 4,
  },
  {
    id: 'b26',
    title: 'Diez negritos',
    author: 'Agatha Christie',
    isbn: '978-84-670-4540-6',
    genre: 'Misterio y Policial',
    availableCopies: 2,
  },
  {
    id: 'b27',
    title: 'El halcón maltés',
    author: 'Dashiell Hammett',
    isbn: '978-84-206-7445-2',
    genre: 'Misterio y Policial',
    availableCopies: 3,
  },
  {
    id: 'b28',
    title: 'La chica del tren',
    author: 'Paula Hawkins',
    isbn: '978-84-081-4147-1',
    genre: 'Misterio y Policial',
    availableCopies: 4,
  },

  // Ensayo y Poesía
  {
    id: 'b29',
    title: 'Veinte poemas de amor y una canción desesperada',
    author: 'Pablo Neruda',
    isbn: '978-84-322-1715-9',
    genre: 'Ensayo y Poesía',
    availableCopies: 5,
  },
  {
    id: 'b30',
    title: 'El laberinto de la soledad',
    author: 'Octavio Paz',
    isbn: '978-84-375-0641-8',
    genre: 'Ensayo y Poesía',
    availableCopies: 3,
  },
  {
    id: 'b31',
    title: 'Desolación',
    author: 'Gabriela Mistral',
    isbn: '978-84-376-2510-2',
    genre: 'Ensayo y Poesía',
    availableCopies: 4,
  },
  {
    id: 'b32',
    title: 'Ficciones',
    author: 'Jorge Luis Borges',
    isbn: '978-84-206-7420-9',
    genre: 'Ensayo y Poesía',
    availableCopies: 2,
  },
  {
    id: 'b33',
    title: 'Una habitación propia',
    author: 'Virginia Woolf',
    isbn: '978-84-322-1510-0',
    genre: 'Ensayo y Poesía',
    availableCopies: 3,
  },
]

export const LOANS = [
  {
    id: 'l1',
    userId: 'u1',
    bookId: 'b1',
    loanDate: '02/12/2026',
    returnDate: '16/12/2026',
    isUpcomingReturn: true,
  },
  {
    id: 'l2',
    userId: 'u1',
    bookId: 'b5',
    loanDate: '05/12/2026',
    returnDate: '19/12/2026',
    isUpcomingReturn: false,
  },
  {
    id: 'l3',
    userId: 'u2',
    bookId: 'b1',
    loanDate: '01/12/2026',
    returnDate: '15/12/2026',
    isUpcomingReturn: true,
  },
  {
    id: 'l4',
    userId: 'u2',
    bookId: 'b7',
    loanDate: '08/12/2026',
    returnDate: '22/12/2026',
    isUpcomingReturn: false,
  },
  {
    id: 'l5',
    userId: 'u3',
    bookId: 'b2',
    loanDate: '03/12/2026',
    returnDate: '17/12/2026',
    isUpcomingReturn: true,
  },
  {
    id: 'l6',
    userId: 'u4',
    bookId: 'b2',
    loanDate: '06/12/2026',
    returnDate: '20/12/2026',
    isUpcomingReturn: false,
  },
  {
    id: 'l7',
    userId: 'u5',
    bookId: 'b3',
    loanDate: '09/12/2026',
    returnDate: '23/12/2026',
    isUpcomingReturn: false,
  },
  {
    id: 'l8',
    userId: 'u6',
    bookId: 'b4',
    loanDate: '04/12/2026',
    returnDate: '18/12/2026',
    isUpcomingReturn: true,
  },
  {
    id: 'l9',
    userId: 'u7',
    bookId: 'b4',
    loanDate: '07/12/2026',
    returnDate: '21/12/2026',
    isUpcomingReturn: false,
  },
  {
    id: 'l10',
    userId: 'u8',
    bookId: 'b24',
    loanDate: '10/12/2026',
    returnDate: '24/12/2026',
    isUpcomingReturn: false,
  },
]

const usersById = new Map(USERS.map((user) => [user.id, user]))
const booksById = new Map(BOOKS.map((book) => [book.id, book]))

export function getBooksByGenre(genre, requestedLimit = MAX_BOOKS_PER_GENRE) {
  const safeLimit = Math.min(
    Math.max(1, Number(requestedLimit) || MAX_BOOKS_PER_GENRE),
    MAX_BOOKS_PER_GENRE
  )

  const matchingBooks = genre
    ? BOOKS.filter((book) => book.genre === genre)
    : BOOKS

  const limitedBooks = matchingBooks.slice(0, safeLimit).map((book) => {
    const activeLoans = LOANS.filter((loan) => loan.bookId === book.id)
    const borrowers = activeLoans
      .map((loan) => usersById.get(loan.userId))
      .filter(Boolean)
      .map((user) => ({
        id: user.id,
        name: user.name,
        initials: user.initials,
      }))

    return {
      ...book,
      loanedCopies: activeLoans.length,
      borrowers,
    }
  })

  return {
    genre: genre || 'Todos',
    limit: MAX_BOOKS_PER_GENRE,
    totalInGenre: matchingBooks.length,
    books: limitedBooks,
  }
}

export function getLoansWithDetails() {
  const detailedLoans = LOANS.map((loan) => {
    const user = usersById.get(loan.userId)
    const book = booksById.get(loan.bookId)

    return {
      id: loan.id,
      loanDate: loan.loanDate,
      returnDate: loan.returnDate,
      isUpcomingReturn: loan.isUpcomingReturn,
      user: {
        id: user.id,
        name: user.name,
        initials: user.initials,
        avatarTone: user.avatarTone,
      },
      book: {
        id: book.id,
        title: book.title,
        author: book.author,
        isbn: book.isbn,
        genre: book.genre,
      },
    }
  })

  const uniqueUserIds = new Set(detailedLoans.map((item) => item.user.id))
  const upcomingReturnsCount = detailedLoans.filter(
    (item) => item.isUpcomingReturn
  ).length

  return {
    loansSummary: {
      totalUsersWithLoans: uniqueUserIds.size,
      totalActiveLoans: detailedLoans.length,
      upcomingReturnsCount,
    },
    loans: detailedLoans,
  }
}
