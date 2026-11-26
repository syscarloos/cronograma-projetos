import type { IDateSchedule } from "../types/schedule.ts"
import { MOCK_PROJECTS } from "../data/mockDates.ts"
import ProjectCard from "./ProjectCard.tsx"
import EmptyCell from "./EmptyCell.tsx"
import type { IProject } from "../types/schedule.ts"

import { useMemo, useState, type CSSProperties } from "react";
import { useMediaQuery } from "react-responsive"
import ProjectModal from "./ProjectModal/ProjectModal.tsx"

import { FaClock } from "react-icons/fa";


interface IScheduleProps {
  selectedDate: IDateSchedule
  selectedTag: string
}

export default function Schedule({ selectedDate, selectedTag }: IScheduleProps) {
  const [isModalOpen, setIsModalOpen] = useState<IProject | null>(null)

  const isDesktop = useMediaQuery({ minWidth: 1024 })

  const projectsOfDay = useMemo(() => {
    return MOCK_PROJECTS.filter((p) => p.date === selectedDate && (selectedTag === "Todos" || p.tags.includes(selectedTag)))
  }, [selectedDate, selectedTag])

  const gridStyleMobile: CSSProperties = {
    display: "grid",
    gridTemplateColumns: "1fr"
  }

  const gridStyleDesktop: CSSProperties = {
    display: "grid",
    gridTemplateColumns: `7rem repeat(${selectedDate.sessions.length}, 1fr)`,
    gap: ".75rem"
  }

  function getProject(time: string, sessionId: number) {
    return projectsOfDay.find((p: IProject) => p.time === time && p.session.id === sessionId)
  }

  function renderGridRow(time: string) {
    if (isDesktop) {
      return (
        <div
          key={time}
          style={gridStyleDesktop}
          className="mb-3 min-h-55"
        >

          <div
            className="py-5.5 px-3.5 font-black text-[2rem] border border-[#263c5c] text-center font-[Unica_One] bg-[#263c5c] text-white rounded-xl"
          >
            {time}
          </div>

          {selectedDate.sessions.map((session) => {
            const project = getProject(time, session.id)

            return project ? (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => setIsModalOpen(project)}
              />
            ) : (
              <EmptyCell key={session.id} />
            )
          })}
        </div>
      )
    }

    const projectsAtTime = selectedDate.sessions
      .map((session) => getProject(time, session.id))
      .filter((project): project is IProject => project !== undefined)

    if (projectsAtTime.length === 0) {
      return null
    }

    return projectsAtTime.map((project) => (
      <div
        key={project.id}
        style={gridStyleMobile}
        className="mb-3"
      >
        <ProjectCard
          project={project}
          onClick={() => setIsModalOpen(project)}
        />
      </div>
    ))
  }

  return (
    <>
      <section>
        <div
          style={isDesktop ? gridStyleDesktop : { display: "none" }}
          className={`hidden mt-16 mb-6 lg:grid grid-cols-[7rem_repeat(${selectedDate.sessions.length},1fr)] gap-3`}
        >
          <div className="py-3.5 flex justify-center items-center px-4 border-b border-slate-300">
            <FaClock size={42} color="#263c5c" />
          </div>
          {selectedDate.sessions.map((s) => (
            <div
              key={s.id}
              className="py-3.5 px-4 border-b border-slate-300"
            >
              {/*  */}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {selectedDate.shifts.map((shift) => {
            const hasProjectsInShift = shift.times.some((time) =>
              selectedDate.sessions.some((session) => getProject(time, session.id))
            )

            if (!isDesktop && !hasProjectsInShift) {
              return null
            }

            return (
              <div
                key={shift.name}
              >
                <p className="py-5.5 px-3.5 text-sm text-slate-100 uppercase font-bold">{shift.name}</p>

                <div>
                  {shift.times.map((time) => renderGridRow(time))}
                </div>
              </div>
            )
          })}
        </div>


        {isModalOpen && (
          <ProjectModal project={isModalOpen} onClose={() => setIsModalOpen(null)} />
        )}
      </section>
    </>
  )
}