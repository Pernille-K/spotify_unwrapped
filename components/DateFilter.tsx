'use client'

import { DateRangePicker } from './react-aria-components/DateRangePicker'
import { ToggleButtonGroup } from './react-aria-components/ToggleButtonGroup'
import { useSearchParams, useRouter } from 'next/navigation'
import { ToggleButton } from './react-aria-components/ToggleButton'
import { today, getLocalTimeZone, parseDate, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfYear, endOfYear } from '@internationalized/date'

export function DateFilter() {
  const searchParams = useSearchParams()
  const from = searchParams.get('from') || undefined
  const to = searchParams.get('to') || undefined

  const router = useRouter()

  function applyRange(from?: string, to?: string) {
    if (!from || !to) {
      router.push('/')
      return
    }
    router.push(`/?from=${from}&to=${to}`)
  }

  return (
    <div className="card flex flex-col gap-3">
      <h2 className="card-title mb-0">Date Filter</h2>
      <ToggleButtonGroup
        aria-label="Date filter"
        selectionMode="single"
        className="flex flex-wrap gap-2"
        onSelectionChange={(keys) => {
          const selected = [...keys][0]

          if (!selected || selected === 'all-time') {
            applyRange()
            return
          }

          const now = today(getLocalTimeZone())

          if (selected === 'this-week') {
            applyRange(startOfWeek(now, 'en-GB').toString(), endOfWeek(now, 'en-GB').toString())
          } else if (selected === 'this-month') {
            applyRange(startOfMonth(now).toString(), endOfMonth(now).toString())
          } else if (selected === 'this-year') {
            applyRange(startOfYear(now).toString(), endOfYear(now).toString())
          }
        }}
      >
        <ToggleButton id="all-time">All time</ToggleButton>
        <ToggleButton id="this-week">This week</ToggleButton>
        <ToggleButton id="this-month">This month</ToggleButton>
        <ToggleButton id="this-year">This year</ToggleButton>
      </ToggleButtonGroup>

      <DateRangePicker
        aria-label="Custom date range"
        value={from && to ? { start: parseDate(from), end: parseDate(to) } : null}
        onChange={(range) => {
          if (range) {
            applyRange(range.start.toString(), range.end.toString())
          } else {
            applyRange()
          }
        }}
      />
    </div>
  )
}
