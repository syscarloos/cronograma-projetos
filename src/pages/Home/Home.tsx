import Header from "../../components/Header/Header.tsx"
import Hero from "../../pages/Home/Hero.tsx"
import DateFilter from "../../components/Filters/Date/DateFilter.tsx"
import TagFilter from "../../components/Filters/Tag/TagFilter.tsx"
import Schedule from "../../components/Schedule.tsx"
import Warn from "../../components/Warn.tsx"

import { type IDateSchedule } from "../../types/schedule.ts"
import { MOCK_DATES } from "../../data/mockDates.ts"

import { FiAlertCircle } from "react-icons/fi";
import { LuAlarmClock } from "react-icons/lu";

import { useState } from "react"

import heroBackground from "../../assets/cinematic_editorial_architectural_and_technological_photograph_in_sophisticated.png"

export default function Home() {
  const [selectedDate, setSelectedDate] = useState<IDateSchedule>(MOCK_DATES[0])
  const [selectedTag, setSelectedTag] = useState<string>("Todos")

  return (
    <>
      <div className="relative min-h-[90vh] flex flex-col justify-between">

        <img
          src={heroBackground}
          alt="Ambiente de desenvolvimento e arquitetura"
          className="absolute inset-0 w-full h-full object-cover -z-20"
        />

        <div className="absolute inset-0 bg-black/60 -z-10" />

        <Header />
        <Hero />
      </div>

      <main>
        <section
          id="cronograma"
          className="bg-linear-to-b bg-[#0d9dd0] from-[#0d9dd0] to-[#042b4b] py-16 px-24 xl:px-6 text-gray-900"
        >
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 mb-12">
            <Warn>
              <FiAlertCircle size={22} color="#fcd34d" />
              <p><span className="font-bold">Atenção: </span>os horários podem sofrer alterações.</p>
            </Warn>
            <Warn>
              <LuAlarmClock size={22} color="#fcd34d" />
              <p><span className="font-bold">Alunos que irão apresentar: </span>chegar com 15 minutos de antecedência.</p>
            </Warn>
          </div>

          <h2 className="text-5xl mb-12 font-semibold text-[#f1f5f9] font-[Unica_One] tracking-[1px]">Cronograma de apresentações</h2>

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