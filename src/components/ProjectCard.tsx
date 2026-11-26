import type { IProject } from "../types/schedule.ts"

import { PiUsersDuotone } from "react-icons/pi";
import { MdLocationOn } from "react-icons/md";

interface IProjectCardProps {
  project: IProject
  onClick?: () => void
}

export default function ProjectCard({ project, onClick }: IProjectCardProps) {
  return (
    <button onClick={onClick} className="p-5 bg-white rounded-xl flex flex-col gap-3 items-start min-h-39 border border-gray-300 shadow-md hover:border-slate-500 transition-colors cursor-pointer text-start">

      <div className=" flex items-center w-full justify-between gap-2 border-b border-gray-200 pb-3">

        <div className="flex items-center gap-3">
          <span className=" text-lg text-shadow-sm text-[#f97316] font-black">{project.session.room}</span>
          <div className="flex items-center gap-0.5 bg-[#d9f1fb] text-[#065e82] text-[.75rem] font-bold px-2 py-1  rounded-md">
            <MdLocationOn />
            <span className="">{project.location}</span>
          </div>
        </div>

        <div>
          {project.tags.map((t) => (
            <span key={t} className="bg-[#2f4560] rounded-full text-white text-[.75rem] font-bold py-1.25 px-3">{t}</span>
          ))}
        </div>
      </div>

      <h3 className="text-[1.25rem] font-bold">{project.title}</h3>

      <p className="max-w-100 text-sm text-slate-600 line-clamp-2">{project.description}</p>

      <div className="flex items-center gap-2 text-sm font-light text-slate-600 mt-auto">
        <PiUsersDuotone size={22} />
        {project.authors.join(", ")}
      </div>
    </button>
  )
}