import { BookOpen, Calendar, UserCheck } from 'lucide-react'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { LoansTable } from '../components/LoansTable.jsx'
import { LoansToolbar } from '../components/LoansToolbar.jsx'
import { PageHero } from '../components/PageHero.jsx'
import { StatCard } from '../components/StatCard.jsx'
import {
  clearLoansFilters,
  loadUserLoans,
  selectAllLoans,
  selectFilteredAndSortedLoans,
  selectLoansError,
  selectLoansLoading,
  selectLoansSearchQuery,
  selectLoansSortBy,
  selectLoansSortOrder,
  selectLoansStatus,
  selectLoansSummary,
  selectPreFilteredUser,
  selectUpcomingOnly,
  setLoansSearchQuery,
  setLoansSortBy,
  setUpcomingOnly,
  toggleLoansSortOrder,
} from '../store/loansSlice.js'

export function UsersLoansPage() {
  const dispatch = useDispatch()

  const allLoans = useSelector(selectAllLoans)
  const filteredLoans = useSelector(selectFilteredAndSortedLoans)
  const summary = useSelector(selectLoansSummary)
  const searchQuery = useSelector(selectLoansSearchQuery)
  const preFilteredUser = useSelector(selectPreFilteredUser)
  const upcomingOnly = useSelector(selectUpcomingOnly)
  const sortBy = useSelector(selectLoansSortBy)
  const sortOrder = useSelector(selectLoansSortOrder)
  const status = useSelector(selectLoansStatus)
  const loading = useSelector(selectLoansLoading)
  const error = useSelector(selectLoansError)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(loadUserLoans())
    }
  }, [dispatch, status])

  const emptyMessage =
    allLoans.length > 0
      ? 'No se encontraron préstamos que coincidan con los filtros aplicados.'
      : 'No hay préstamos vigentes registrados en este momento.'

  return (
    <div className="space-y-5">
      <PageHero
        title="Usuarios y libros prestados"
        subtitle="Visualización de lectores activos junto con el título, autor, ISBN y fechas de préstamo y devolución de cada ejemplar solicitado."
      />

      <section
        aria-label="Resumen de préstamos"
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        <StatCard
          testId="stat-users-with-loans"
          label="Usuarios con préstamos"
          value={summary.totalUsersWithLoans}
          description="lectores registrados"
          icon={UserCheck}
          tone="blue"
        />
        <StatCard
          testId="stat-active-loans"
          label="Préstamos vigentes"
          value={summary.totalActiveLoans}
          description="ejemplares en circulación"
          icon={BookOpen}
          tone="orange"
        />
        <StatCard
          testId="stat-upcoming-returns"
          label="Próximas devoluciones"
          value={summary.upcomingReturnsCount}
          description="esta semana"
          icon={Calendar}
          tone="teal"
        />
      </section>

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
          Cargando listado de préstamos...
        </div>
      ) : (
        !error && (
          <>
            <LoansToolbar
              searchQuery={searchQuery}
              onSearchChange={(value) => dispatch(setLoansSearchQuery(value))}
              upcomingOnly={upcomingOnly}
              onUpcomingChange={(value) => dispatch(setUpcomingOnly(value))}
              sortBy={sortBy}
              onSortByChange={(value) => dispatch(setLoansSortBy(value))}
              sortOrder={sortOrder}
              onToggleSortOrder={() => dispatch(toggleLoansSortOrder())}
              preFilteredUser={preFilteredUser}
              onClearFilters={() => dispatch(clearLoansFilters())}
              displayedCount={filteredLoans.length}
              totalCount={allLoans.length}
            />

            <LoansTable loans={filteredLoans} emptyMessage={emptyMessage} />
          </>
        )
      )}
    </div>
  )
}
