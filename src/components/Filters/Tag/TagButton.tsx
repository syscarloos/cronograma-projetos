interface IFilterTagButtonProps {
  tagName: string
  isSelected: boolean
  onSelectTag: () => void
}

export default function FilterTagButton({ tagName, isSelected, onSelectTag }: IFilterTagButtonProps) {
  return (
    <button
      onClick={onSelectTag}
      className={`${isSelected ? "bg-[#263b5c] text-white" : "bg-white text-[#14151a] hover:scale-99 transition-transform"} py-1 w-full shadow-md rounded-md cursor-pointer border border-[#b9b9b9]`}
    >
      <span className="text-2xl font-[Teko]">{tagName}</span>
    </button>
  )
}