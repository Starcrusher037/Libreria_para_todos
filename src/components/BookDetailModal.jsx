import { BookOpen, CheckCircle2, Eye, User, X } from 'lucide-react'
import { useEffect } from 'react'

function formatCopiesLabel(count, singular, plural) {
  return `${count} ${count === 1 ? singular : plural}`
}

export function BookDetailModal({ book, onClose, onSelectBorrower }) {
  useEffect(() => {
    if (!book) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [book, onClose])

  if (!book) {
    return null
  }

  const hasLoans = book.loanedCopies > 0

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-900/45 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="book-detail-title"
        data-testid="book-detail-modal"
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl border border-stone-200/90 shadow-xl max-w-lg w-full p-6 sm:p-7 space-y-5"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-block bg-[#e6f0f4] text-[#296478] text-xs font-semibold px-3 py-1 rounded-full">
              {book.genre}
            </span>
            <span className="inline-flex items-center gap-1.5 bg-[#fde047] border border-[#eab308]/40 text-[#5c4304] text-xs font-semibold px-3 py-1 rounded-full">
              <Eye className="h-3 w-3" aria-hidden="true" />
              <span>Solo lectura</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha del libro"
            className="p-1.5 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div>
          <h2
            id="book-detail-title"
            className="font-display text-2xl font-bold text-stone-900 leading-snug"
          >
            {book.title}
          </h2>
          <p className="mt-1 text-base text-stone-600">{book.author}</p>
        </div>

        <dl className="bg-[#f4f1eb] rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
          <div>
            <dt className="text-xs font-medium text-stone-500 uppercase tracking-wide">
              ISBN
            </dt>
            <dd className="mt-0.5 font-mono font-semibold text-stone-800">
              {book.isbn}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-stone-500 uppercase tracking-wide">
              Género literario
            </dt>
            <dd className="mt-0.5 font-semibold text-stone-800">{book.genre}</dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-stone-500 uppercase tracking-wide">
              Disponibilidad
            </dt>
            <dd className="mt-0.5 inline-flex items-center gap-1.5 font-semibold text-[#1d8a4e]">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {formatCopiesLabel(
                  book.availableCopies,
                  'copia disponible',
                  'copias disponibles'
                )}
              </span>
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-stone-500 uppercase tracking-wide">
              En circulación
            </dt>
            <dd
              className={`mt-0.5 inline-flex items-center gap-1.5 font-semibold ${
                hasLoans ? 'text-[#c2540f]' : 'text-stone-600'
              }`}
            >
              <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {formatCopiesLabel(
                  book.loanedCopies,
                  'copia prestada',
                  'copias prestadas'
                )}
              </span>
            </dd>
          </div>
        </dl>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-stone-600">
            Lectores con copia en préstamo
          </h3>

          {book.borrowers.length > 0 ? (
            <>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {book.borrowers.map((borrower) => (
                  <button
                    key={`modal-${book.id}-${borrower.id}`}
                    type="button"
                    onClick={() => onSelectBorrower?.(borrower)}
                    className="inline-flex items-center gap-1.5 bg-[#e8eff3] text-[#234d5e] hover:bg-[#d5e4ec] hover:text-[#183947] text-xs font-medium px-3 py-1.5 rounded-full transition-colors cursor-pointer"
                  >
                    <User className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{borrower.name}</span>
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-stone-500">
                Haz clic en un lector para consultar sus préstamos activos.
              </p>
            </>
          ) : (
            <p className="mt-2 text-sm text-stone-500 italic">
              Sin préstamos activos
            </p>
          )}
        </div>

        <div className="pt-3 border-t border-stone-200/80 flex items-center justify-between gap-3">
          <span className="text-xs text-stone-500">
            Ficha bibliográfica de solo lectura
          </span>
          <button
            type="button"
            onClick={onClose}
            data-testid="close-book-modal"
            className="px-4 py-1.5 rounded-full text-sm font-semibold bg-[#ea6817] text-white hover:bg-[#dc5609] transition-colors cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  )
}
