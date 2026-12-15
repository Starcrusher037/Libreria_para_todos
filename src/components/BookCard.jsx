import { BookOpen, CheckCircle2, Eye, User } from 'lucide-react'

function formatCopiesLabel(count, singular, plural) {
  return `${count} ${count === 1 ? singular : plural}`
}

export function BookCard({ book, onSelectBook, onSelectBorrower }) {
  const hasLoans = book.loanedCopies > 0

  return (
    <article
      data-testid="book-card"
      onClick={() => onSelectBook?.(book)}
      className="bg-white/95 rounded-2xl border border-stone-200/80 shadow-xs p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all hover:border-[#ea6817]/40 hover:shadow-md cursor-pointer"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-block bg-[#e6f0f4] text-[#296478] text-xs font-semibold px-3 py-1 rounded-full">
            {book.genre}
          </span>
          <span className="text-xs font-mono text-stone-500">
            ISBN {book.isbn}
          </span>
        </div>

        <h2 className="mt-3 text-lg font-bold text-stone-900 leading-snug">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onSelectBook?.(book)
            }}
            className="text-left hover:text-[#c2540f] transition-colors cursor-pointer focus:outline-none focus-visible:underline"
          >
            {book.title}
          </button>
        </h2>
        <p className="mt-0.5 text-sm text-stone-600">{book.author}</p>
      </div>

      <div className="space-y-3">
        <div className="bg-[#f4f1eb] rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-medium">
          <span className="inline-flex items-center gap-1.5 text-[#1d8a4e]">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {formatCopiesLabel(
                book.availableCopies,
                'copia disponible',
                'copias disponibles'
              )}
            </span>
          </span>

          <span
            className={`inline-flex items-center gap-1.5 ${
              hasLoans ? 'text-[#c2540f]' : 'text-stone-500'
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
          </span>
        </div>

        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-stone-600">
              Usuarios con copia en préstamo:
            </p>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#296478]">
              <Eye className="h-3 w-3" aria-hidden="true" />
              <span>Ver ficha</span>
            </span>
          </div>

          {book.borrowers.length > 0 ? (
            <div className="mt-2 flex flex-wrap gap-2">
              {book.borrowers.map((borrower) => (
                <button
                  key={`${book.id}-${borrower.id}`}
                  type="button"
                  data-testid="borrower-pill"
                  title={`Ver préstamos de ${borrower.name}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    onSelectBorrower?.(borrower)
                  }}
                  className="inline-flex items-center gap-1.5 bg-[#e8eff3] text-[#234d5e] hover:bg-[#d5e4ec] hover:text-[#183947] text-xs font-medium px-3 py-1 rounded-full transition-colors cursor-pointer"
                >
                  <User className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>{borrower.name}</span>
                </button>
              ))}
            </div>
          ) : (
            <p className="mt-1.5 text-xs text-stone-500 italic">
              Sin préstamos activos
            </p>
          )}
        </div>
      </div>
    </article>
  )
}
