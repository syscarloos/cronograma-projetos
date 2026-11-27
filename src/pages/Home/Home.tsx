import Header from "../../components/Header/Header.tsx"
import DateFilter from "../../components/Filters/Date/DateFilter.tsx"
import TagFilter from "../../components/Filters/Tag/TagFilter.tsx"
import Schedule from "../../components/Schedule.tsx"
import Warn from "../../components/Warn.tsx"

import { type IDateSchedule } from "../../types/schedule.ts"
import { MOCK_DATES } from "../../data/mockDates.ts"

import { FiAlertCircle } from "react-icons/fi";
import { LuAlarmClock } from "react-icons/lu";

import { useState } from "react"

export default function Home() {
  const [selectedDate, setSelectedDate] = useState<IDateSchedule>(MOCK_DATES[0])
  const [selectedTag, setSelectedTag] = useState<string>("Todos")

  return (
    <>
      <Header />

      <main>
        <section className="bg-linear-to-b from-[#0a2f4a] to-[#145f87] pb-12">
          <div className="grid grid-cols-1 xl:grid-cols-[max-content_max-content] justify-center gap-5 mt-16">
            <Warn>
              <div>
                <strong className="text-3xl font-[Teko]">Os horários podem mudar</strong>
                <p>Por favor, verifique as datas e horários com antecedência.</p>
              </div>
            </Warn>
            <Warn>
              <div>
                <strong className="text-3xl font-[Teko] text-[#ffd2b3]">Vai apresentar? Chegue 15 minutos antes</strong>
                <p>Use este tempo para se organizar e se preparar para a apresentação.</p>
              </div>
            </Warn>
          </div>
        </section>

        <section
          id="cronograma"
          className="bg-linear-180 from-[#145f87] to-[#0a2f4a] pb-16 px-24 xl:px-6 text-gray-900"
        >
          <h2 className="text-5xl mb-12 font-semibold text-[#f1f5f9] font-[Teko] tracking-[1px]">Cronograma de apresentações</h2>

          <div className="flex flex-col justify-between flex-wrap gap-2 w-full">
            <DateFilter
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
            />

            <TagFilter
              selectedTag={selectedTag}
              onChangeTag={setSelectedTag}
            />
          </div>

          <Schedule
            selectedDate={selectedDate}
            selectedTag={selectedTag}
          />
        </section>
      </main>
    </>
  )
}