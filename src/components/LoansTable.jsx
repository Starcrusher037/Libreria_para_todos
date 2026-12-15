export function LoansTable({
  loans,
  emptyMessage = 'No hay préstamos vigentes registrados en este momento.',
}) {
  if (!loans.length) {
    return (
      <div className="bg-white/95 rounded-2xl border border-stone-200/80 shadow-xs p-8 text-center text-sm text-stone-600">
        {emptyMessage}
      </div>
    )
  }

  return (
    <section
      aria-label="Listado de usuarios y libros prestados"
      className="bg-white/95 rounded-2xl border border-stone-200/80 shadow-xs overflow-hidden"
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#f6f4ef] border-b border-stone-200/80 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
              <th scope="col" className="px-6 py-3.5">
                Usuario
              </th>
              <th scope="col" className="px-6 py-3.5">
                Libro prestado
              </th>
              <th scope="col" className="px-6 py-3.5">
                ISBN
              </th>
              <th scope="col" className="px-6 py-3.5">
                Fecha de préstamo
              </th>
              <th scope="col" className="px-6 py-3.5">
                Fecha de devolución
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-stone-200/70 text-sm">
            {loans.map((loan) => {
              const avatarClasses =
                loan.user.avatarTone === 'orange'
                  ? 'bg-[#fde8d7] text-[#c2410c]'
                  : 'bg-[#e0f2fe] text-[#0369a1]'

              return (
                <tr
                  key={loan.id}
                  data-testid="loan-row"
                  data-upcoming={String(Boolean(loan.isUpcomingReturn))}
                  className="hover:bg-stone-50/80 transition-colors"
                >
                  <td className="px-6 py-3.5 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`h-8 w-8 rounded-full inline-flex items-center justify-center text-xs font-bold shrink-0 ${avatarClasses}`}
                      >
                        {loan.user.initials}
                      </span>
                      <span className="font-semibold text-stone-900">
                        {loan.user.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-3.5">
                    <div className="font-semibold text-stone-900">
                      {loan.book.title}
                    </div>
                    <div className="text-xs text-stone-500">
                      {loan.book.author}
                    </div>
                  </td>

                  <td className="px-6 py-3.5 whitespace-nowrap font-mono text-xs text-stone-600">
                    {loan.book.isbn}
                  </td>

                  <td className="px-6 py-3.5 whitespace-nowrap text-stone-700">
                    {loan.loanDate}
                  </td>

                  <td className="px-6 py-3.5 whitespace-nowrap">
                    <span className="inline-block bg-[#e5f1fa] text-[#1e6698] text-xs font-semibold px-3 py-1 rounded-full">
                      {loan.returnDate}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}
