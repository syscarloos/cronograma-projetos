import type { IProject } from "../../types/schedule.ts"

interface IProjectModalProps {
  project: IProject
  onClose: () => void
}

export default function ProjectModal({ project, onClose }: IProjectModalProps) {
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
        <h4 className="font-semibold text-sm mt-5 mb-2 text-[#14151aad]">Apresentação</h4>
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

        <h4 className="font-semibold text-sm mt-5 mb-2 text-[#14151aad]">Equipe</h4>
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

        <h4 className="font-semibold text-sm mt-5 mb-2 text-[#14151aad]">Avaliadores</h4>
        <ul className="text-sm font-light">

          {Object.entries(project.evaluators).map(([_, values], index) => (
            <li key={index} className="flex justify-between py-2.5 border-t border-gray-200">
              <span>{values.label}</span>
              <span className="font-normal">{values.names.join(", ")}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}