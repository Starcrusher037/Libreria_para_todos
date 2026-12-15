import { Filter, Search, X } from 'lucide-react'

export function GenreFilter({
  genres,
  selectedGenre,
  onSelectGenre,
  displayedCount,
  maxPerGenre = 10,
  searchQuery = '',
  onSearchChange,
  onClearSearch,
}) {
  return (
    <section
      aria-label="Filtrar por género literario"
      className="bg-white/95 rounded-2xl border border-stone-200/80 shadow-xs px-5 sm:px-6 py-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-stone-800">
          <Filter className="h-4 w-4 text-stone-600" aria-hidden="true" />
          <span>Filtrar por género literario</span>
        </div>

        <span
          data-testid="genre-limit-badge"
          className="inline-flex items-center self-start sm:self-auto bg-[#fde68a] border border-[#eab308]/35 text-[#5c4304] text-xs font-semibold px-3 py-1 rounded-full"
        >
          Mostrando {displayedCount} de {maxPerGenre} máx.
        </span>
      </div>

      <div className="mt-3.5 flex flex-wrap gap-2.5">
        {genres.map((genre) => {
          const isSelected = genre === selectedGenre
          return (
            <button
              key={genre}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectGenre(genre)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#ea6817] text-white shadow-xs'
                  : 'bg-white text-stone-700 border border-stone-300/90 hover:border-stone-400 hover:bg-stone-50'
              }`}
            >
              {genre}
            </button>
          )
        })}
      </div>

      <div className="mt-4 pt-3.5 border-t border-stone-200/70">
        <div className="relative">
          <Search
            className="h-4 w-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Buscar en el género activo por título, autor o ISBN..."
            aria-label="Buscar libros por título, autor o ISBN"
            data-testid="catalog-search-input"
            className="w-full bg-[#faf8f4] border border-stone-300/80 rounded-xl pl-10 pr-10 py-2 text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-[#ea6817] focus:ring-2 focus:ring-[#ea6817]/15"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onClearSearch?.()}
              aria-label="Limpiar búsqueda"
              data-testid="clear-catalog-search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-200/60 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
