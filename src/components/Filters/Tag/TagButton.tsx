interface IFilterTagButtonProps {
  tagName: string
  isSelected: boolean
  onSelectTag: () => void
}

export default function FilterTagButton({ tagName, isSelected, onSelectTag }: IFilterTagButtonProps) {
  return (
    <button
      onClick={onSelectTag}
      className={`${isSelected ? "bg-[#2f4560] text-white" : "bg-white text-[#14151a] hover:scale-99 transition-transform"} py-2 px-4 max-w-25 w-full shadow-md rounded-md cursor-pointer border border-[#b9b9b9]`}
    >
      <span className="text-xl font-[Unica_One]">{tagName}</span>
    </button>
  )
}