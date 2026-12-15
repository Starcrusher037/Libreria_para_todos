import { Eye } from 'lucide-react'

export function PageHero({ title, subtitle }) {
  return (
    <section className="bg-white/95 rounded-2xl border border-stone-200/80 shadow-xs px-6 sm:px-8 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div className="max-w-2xl">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
          {title}
        </h1>
        <p className="mt-1.5 text-sm sm:text-[15px] text-stone-600 leading-relaxed">
          {subtitle}
        </p>
      </div>

      <div className="inline-flex items-center gap-2 self-start md:self-center bg-[#fde047] border border-[#eab308]/40 text-[#5c4304] text-xs font-semibold px-3.5 py-1.5 rounded-full shrink-0">
        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Modo consulta directa</span>
      </div>
    </section>
  )
}
