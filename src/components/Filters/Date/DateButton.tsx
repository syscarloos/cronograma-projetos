interface IFilterDateProps {
  date: string
  label: string
  isSelected: boolean
  onClick: () => void
}

export default function FilterDateButton({ date, label, isSelected, onClick }: IFilterDateProps) {
  return (
    <button
      className={`px-4 font-[Unica_One] text-2xl py-2 w-35 shadow-md rounded-md cursor-pointer border border-[#b9b9b9] ${isSelected ? "bg-[#2f4560] text-white" : " bg-white text-[#2c2c2c] hover:-translate-y-0.5 transition-transform"}`}
      onClick={onClick}
    >
      <strong className="text-md">{date}</strong>
      <p className="text-sm font-[Manrope]">{label}</p>
    </button>
  )
}