import { ArrowUpDown, Filter, Search, X } from 'lucide-react'

export function LoansToolbar({
  searchQuery,
  onSearchChange,
  upcomingOnly,
  onUpcomingChange,
  sortBy,
  onSortByChange,
  sortOrder,
  onToggleSortOrder,
  preFilteredUser,
  onClearFilters,
  displayedCount,
  totalCount,
}) {
  return (
    <section
      aria-label="Filtrar y ordenar préstamos"
      className="bg-white/95 rounded-2xl border border-stone-200/80 shadow-xs px-5 sm:px-6 py-4 space-y-3.5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-stone-800">
          <Filter className="h-4 w-4 text-stone-600" aria-hidden="true" />
          <span>Filtrar y ordenar préstamos</span>
        </div>

        <span
          data-testid="loans-count-badge"
          className="inline-flex items-center self-start sm:self-auto bg-[#fde68a] border border-[#eab308]/35 text-[#5c4304] text-xs font-semibold px-3 py-1 rounded-full"
        >
          Mostrando {displayedCount} de {totalCount} préstamos
        </span>
      </div>

      {preFilteredUser && (
        <div
          data-testid="prefiltered-user-banner"
          className="bg-[#e6f0f4] border border-[#296478]/20 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#234d5e]"
        >
          <span>
            Lector pre-filtrado desde el catálogo:{' '}
            <strong className="font-semibold text-[#183947]">
              {preFilteredUser}
            </strong>
          </span>

          <button
            type="button"
            onClick={onClearFilters}
            data-testid="clear-loans-filters"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white text-[#234d5e] border border-[#296478]/25 hover:bg-[#f6fafc] transition-colors cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Limpiar filtros</span>
          </button>
        </div>
      )}

      <div className="flex flex-col lg:flex-row lg:items-center gap-3">
        <div className="relative flex-1">
          <Search
            className="h-4 w-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar por usuario, libro o ISBN..."
            aria-label="Buscar por usuario, libro o ISBN"
            data-testid="loans-search-input"
            className="w-full bg-[#faf8f4] border border-stone-300/80 rounded-xl pl-10 pr-10 py-2 text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-[#ea6817] focus:ring-2 focus:ring-[#ea6817]/15"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Limpiar búsqueda de préstamos"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-200/60 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Filtrar por estado de devolución"
          className="inline-flex flex-wrap items-center gap-2 shrink-0"
        >
          <button
            type="button"
            aria-pressed={!upcomingOnly}
            onClick={() => onUpcomingChange(false)}
            data-testid="filter-loans-all"
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
              !upcomingOnly
                ? 'bg-[#ea6817] text-white shadow-xs'
                : 'bg-white text-stone-700 border border-stone-300/90 hover:border-stone-400 hover:bg-stone-50'
            }`}
          >
            Todos
          </button>
          <button
            type="button"
            aria-pressed={upcomingOnly}
            onClick={() => onUpcomingChange(true)}
            data-testid="filter-loans-upcoming"
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
              upcomingOnly
                ? 'bg-[#ea6817] text-white shadow-xs'
                : 'bg-white text-stone-700 border border-stone-300/90 hover:border-stone-400 hover:bg-stone-50'
            }`}
          >
            Próximas devoluciones
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <label
            htmlFor="loans-sort-select"
            className="text-xs font-medium text-stone-600 whitespace-nowrap"
          >
            Ordenar por
          </label>
          <select
            id="loans-sort-select"
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value)}
            data-testid="loans-sort-select"
            className="bg-[#faf8f4] border border-stone-300/80 rounded-xl px-3 py-2 text-sm text-stone-800 focus:outline-none focus:border-[#ea6817] focus:ring-2 focus:ring-[#ea6817]/15"
          >
            <option value="default">Predeterminado</option>
            <option value="loanDate">Fecha de préstamo</option>
            <option value="returnDate">Fecha de devolución</option>
            <option value="userName">Usuario</option>
          </select>

          <button
            type="button"
            onClick={onToggleSortOrder}
            disabled={sortBy === 'default'}
            data-testid="loans-sort-order"
            aria-label={
              sortOrder === 'asc'
                ? 'Orden ascendente, cambiar a descendente'
                : 'Orden descendente, cambiar a ascendente'
            }
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-stone-300/80 bg-[#faf8f4] text-stone-700 hover:bg-stone-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{sortOrder === 'asc' ? 'Asc' : 'Desc'}</span>
          </button>
        </div>
      </div>
    </section>
  )
}
