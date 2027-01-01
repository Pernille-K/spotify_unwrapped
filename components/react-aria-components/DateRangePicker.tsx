'use client'

import { CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react'
import {
  DateRangePicker as AriaDateRangePicker,
  Button,
  CalendarCell,
  CalendarGrid,
  DateInput,
  DateSegment,
  Dialog,
  Group,
  Heading,
  Label,
  Popover,
  RangeCalendar,
  type DateRangePickerProps,
  type DateValue,
} from 'react-aria-components'

interface SimpleDateRangePickerProps<T extends DateValue> extends Omit<DateRangePickerProps<T>, 'className'> {
  label?: string
  className?: string
}

export function DateRangePicker<T extends DateValue>({ label, className = '', ...props }: SimpleDateRangePickerProps<T>) {
  return (
    <AriaDateRangePicker {...props} className={`flex flex-col gap-1 ${className}`}>
      {label && <Label className="text-sm font-medium">{label}</Label>}

      <Group className="date-input-group">
        <DateInput slot="start" className="flex items-center">
          {(segment) => <DateSegment segment={segment} className="date-segment" />}
        </DateInput>
        <span aria-hidden="true" className="px-1.5 text-muted">
          -
        </span>
        <DateInput slot="end" className="flex items-center">
          {(segment) => <DateSegment segment={segment} className="date-segment" />}
        </DateInput>
        <Button className="icon-btn">
          <CalendarIcon aria-hidden className="h-4 w-4" />
        </Button>
      </Group>

      <Popover placement="bottom end" className="calendar-popover">
        <Dialog className="outline-none">
          <RangeCalendar className="w-fit">
            <header className="mb-2 flex items-center justify-between gap-2">
              <Button slot="previous" className="icon-btn">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Heading className="text-sm font-semibold" />
              <Button slot="next" className="icon-btn">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </header>

            <CalendarGrid className="border-collapse text-center text-sm">
              {(date) => <CalendarCell date={date} className="calendar-cell" />}
            </CalendarGrid>
          </RangeCalendar>
        </Dialog>
      </Popover>
    </AriaDateRangePicker>
  )
}
