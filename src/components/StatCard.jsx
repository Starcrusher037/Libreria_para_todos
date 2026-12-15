const TONE_STYLES = {
  blue: 'text-[#2b729e]',
  green: 'text-[#1d8a4e]',
  orange: 'text-[#ea6a19]',
  teal: 'text-[#256f91]',
}

export function StatCard({ label, value, description, icon: Icon, tone = 'blue', testId }) {
  const iconColor = TONE_STYLES[tone] || TONE_STYLES.blue

  return (
    <article
      data-testid={testId}
      className="bg-white/95 rounded-2xl border border-stone-200/80 shadow-xs px-5 py-4 flex flex-col justify-between"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-stone-600">{label}</span>
        {Icon && <Icon className={`h-4 w-4 ${iconColor}`} aria-hidden="true" />}
      </div>

      <div className="mt-2 flex items-baseline gap-2.5">
        <span className="font-display text-3xl font-bold text-stone-900 leading-none">
          {value}
        </span>
        <span className="text-xs text-stone-500">{description}</span>
      </div>
    </article>
  )
}
