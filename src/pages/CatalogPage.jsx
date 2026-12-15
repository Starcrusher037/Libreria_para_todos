import { BookMarked, CheckCircle2, Clock } from 'lucide-react'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { BookCard } from '../components/BookCard.jsx'
import { BookDetailModal } from '../components/BookDetailModal.jsx'
import { GenreFilter } from '../components/GenreFilter.jsx'
import { PageHero } from '../components/PageHero.jsx'
import { StatCard } from '../components/StatCard.jsx'
import { MAX_BOOKS_PER_GENRE } from '../mocks/data.js'
import {
  clearCatalogSearch,
  clearSelectedBook,
  loadBooksByGenre,
  loadGenres,
  selectCatalogBooks,
  selectCatalogError,
  selectCatalogGenres,
  selectCatalogGenresStatus,
  selectCatalogLoading,
  selectCatalogSearchQuery,
  selectFilteredBooks,
  selectSelectedBook,
  selectSelectedGenre,
  setCatalogSearchQuery,
  setSelectedBook,
  setSelectedGenre,
} from '../store/catalogSlice.js'
import { setPreFilteredUser } from '../store/loansSlice.js'

export function CatalogPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const genres = useSelector(selectCatalogGenres)
  const selectedGenre = useSelector(selectSelectedGenre)
  const allBooksInGenre = useSelector(selectCatalogBooks)
  const filteredBooks = useSelector(selectFilteredBooks)
  const searchQuery = useSelector(selectCatalogSearchQuery)
  const selectedBook = useSelector(selectSelectedBook)
  const genresStatus = useSelector(selectCatalogGenresStatus)
  const loading = useSelector(selectCatalogLoading)
  const error = useSelector(selectCatalogError)

  useEffect(() => {
    if (genresStatus === 'idle') {
      dispatch(loadGenres())
        .unwrap()
        .then((data) => {
          const defaultGenre = data.genres?.[0]
          if (defaultGenre) {
            dispatch(loadBooksByGenre(defaultGenre))
          }
        })
        .catch(() => {})
    }
  }, [dispatch, genresStatus])

  function handleSelectGenre(genre) {
    if (genre === selectedGenre) return
    dispatch(setSelectedGenre(genre))
    dispatch(loadBooksByGenre(genre))
  }

  function handleSelectBorrower(borrower) {
    dispatch(clearSelectedBook())
    dispatch(setPreFilteredUser(borrower.name))
    navigate('/usuarios')
  }

  const totalAvailable = filteredBooks.reduce(
    (sum, book) => sum + book.availableCopies,
    0
  )
  const totalLoaned = filteredBooks.reduce(
    (sum, book) => sum + book.loanedCopies,
    0
  )

  return (
    <div className="space-y-5">
      <PageHero
        title="Catálogo por género literario"
        subtitle="Consulta la disponibilidad de ejemplares, copias en préstamo y lectores asignados. Se muestran hasta 10 libros por género."
      />

      <section
        aria-label="Resumen del catálogo"
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        <StatCard
          testId="stat-titles"
          label="Títulos mostrados"
          value={filteredBooks.length}
          description={`de máx. ${MAX_BOOKS_PER_GENRE} por género`}
          icon={BookMarked}
          tone="blue"
        />
        <StatCard
          testId="stat-available"
          label="Copias disponibles"
          value={totalAvailable}
          description="listas para préstamo"
          icon={CheckCircle2}
          tone="green"
        />
        <StatCard
          testId="stat-loaned"
          label="Copias prestadas"
          value={totalLoaned}
          description="actualmente en circulación"
          icon={Clock}
          tone="orange"
        />
      </section>

      {genres.length > 0 && (
        <GenreFilter
          genres={genres}
          selectedGenre={selectedGenre}
          onSelectGenre={handleSelectGenre}
          displayedCount={filteredBooks.length}
          maxPerGenre={MAX_BOOKS_PER_GENRE}
          searchQuery={searchQuery}
          onSearchChange={(value) => dispatch(setCatalogSearchQuery(value))}
          onClearSearch={() => dispatch(clearCatalogSearch())}
        />
      )}

      {error && (
        <div
          role="alert"
          className="bg-red-50 border border-red-200 text-red-800 rounded-2xl px-5 py-4 text-sm font-medium"
        >
          {error}
        </div>
      )}

      {loading ? (
        <div
          aria-live="polite"
          className="bg-white/95 rounded-2xl border border-stone-200/80 shadow-xs p-8 text-center text-sm text-stone-600"
        >
          Cargando catálogo de libros...
        </div>
      ) : filteredBooks.length === 0 && allBooksInGenre.length > 0 ? (
        <div className="bg-white/95 rounded-2xl border border-stone-200/80 shadow-xs p-8 text-center space-y-3">
          <p className="text-sm text-stone-600">
            No se encontraron libros en {selectedGenre} que coincidan con &ldquo;
            {searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => dispatch(clearCatalogSearch())}
            data-testid="empty-clear-catalog-search"
            className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[#ea6817] text-white hover:bg-[#dc5609] transition-colors cursor-pointer"
          >
            Mostrar todos los libros
          </button>
        </div>
      ) : (
        <section
          aria-label="Libros disponibles del género seleccionado"
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onSelectBook={(selected) => dispatch(setSelectedBook(selected))}
              onSelectBorrower={handleSelectBorrower}
            />
          ))}
        </section>
      )}

      <BookDetailModal
        book={selectedBook}
        onClose={() => dispatch(clearSelectedBook())}
        onSelectBorrower={handleSelectBorrower}
      />
    </div>
  )
}
