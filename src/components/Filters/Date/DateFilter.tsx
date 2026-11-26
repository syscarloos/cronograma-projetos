import DateButton from "./DateButton.tsx"

import type { IDateSchedule } from "../../../types/schedule.ts"
import { MOCK_DATES } from "../../../data/mockDates.ts"

interface IDateFilterProps {
  selectedDate: IDateSchedule
  onSelectDate: (date: IDateSchedule) => void
}

export default function DateFilter({ selectedDate, onSelectDate }: IDateFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 bg-transparent p-1.5 rounded-2xl">
      {MOCK_DATES.map((d) => (
        <DateButton
          key={d.dayMonth}
          date={d.dayMonth}
          label={d.dayPeriod}
          isSelected={selectedDate === d}
          onClick={() => onSelectDate(d)}
        />
      ))}
    </div>
  )
}