type StatsInfoProps = {
  label?: string | null
  value?: string | null
  placeholder?: string
}

export function StatsInfo({
  label,
  value,
  placeholder = 'Hover over the chart to inspect',
}: StatsInfoProps) {
  return (
    <div className="mt-2 h-6 text-center text-sm">
      {label ? (
        <span>
          <strong>{label}</strong>
          {value && <span className="text-muted"> — {value}</span>}
        </span>
      ) : (
        <span className="text-muted">{placeholder}</span>
      )}
    </div>
  )
}
