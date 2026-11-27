import type { IProject } from "../../types/schedule.ts"
import employee1 from "../../assets/employee-1.jpg"
import employee2 from "../../assets/employee-2.jpg"
import employee3 from "../../assets/employee-3.jpg"

interface IProjectModalProps {
  project: IProject
  onClose: () => void
}

export default function ProjectModal({ project, onClose }: IProjectModalProps) {
  const evaluatorImages = [employee1, employee2, employee3]

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 flex items-center justify-center bg-black/70 bg-opacity-50 z-50 backdrop-blur-xs"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="bg-white rounded-lg p-12 w-11/12 max-w-lg relative"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 p-2 rounded-2xl cursor-pointer transition-colors hover:bg-gray-200"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
        <div className="flex gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="bg-[#2f4560] rounded-full text-white text-[.75rem] font-bold py-1.25 px-3"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-[1.75rem] font-bold my-3">{project.title}</h3>
        <p className="text-[#14151aad]">{project.description}</p>
        <h4 className="font-semibold text-sm mt-5 mb-2 text-[#f97316]">Apresentação</h4>
        <ul className="text-sm font-light">
          <li className="flex justify-between py-2.5 border-t border-gray-200">
            <span>Data</span>
            <span className="font-normal">{project.date.fullDate}</span>
          </li>
          <li className="flex justify-between py-2.5 border-t border-gray-200">
            <span>Horário</span>
            <span className="font-normal">{project.time}</span>
          </li>
          <li className="flex justify-between py-2.5 border-t border-gray-200">
            <span>Local</span>
            <span className="font-normal">{project.session.room || "Sala não especificada"}</span>
          </li>
        </ul>

        <h4 className="font-semibold text-sm mt-5 mb-2 text-[#f97316]">Estudantes</h4>
        <ul className="text-sm font-light">
          {project.authors.map((author, index) => (
            <li
              key={index}
              className="flex justify-between py-2.5 border-t border-gray-200"
            >
              <span className="font-normal">{author}</span>
            </li>
          ))}
        </ul>

        <h4 className="font-semibold text-sm mt-5 mb-2 text-[#f97316]">Avaliadores</h4>
        <ul className="text-sm font-light">

          {Object.entries(project.evaluators).map(([_, value], index) => (
            <li key={index}
              className="flex flex-col justify-between py-2.5 border-t border-gray-200"
            >
              <span>{value.label}</span>

              <div className="flex items-center gap-2 mt-2">
                {value.names.map((name, nameIndex) => (
                  <div key={nameIndex} className="flex items-center gap-2 border border-slate-200 py-1 pl-1 pr-3 rounded-3xl">
                    <img src={evaluatorImages[index]} alt="" className="w-7 h-7 rounded-full object-cover"/>
                    <span>{name}</span>
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}