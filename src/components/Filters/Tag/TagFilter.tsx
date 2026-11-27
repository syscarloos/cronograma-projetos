import TagButton from "./TagButton.tsx"

interface ITagFilterProps {
  selectedTag: string
  onChangeTag: (tag: string) => void
}

export default function TagFilter({ selectedTag, onChangeTag }: ITagFilterProps) {
  const tags = ["Todos", "PD1", "PD2", "PI"]

  return (
    <div className="flex items-center gap-2 bg-transparent px-2 py-2 rounded-2xl max-w-[20%]">
      {tags.map((tag) => (
        <TagButton
          key={tag}
          isSelected={selectedTag === tag}
          onSelectTag={() => onChangeTag(tag)}
          tagName={tag}
        />
      ))}
    </div>
  )
}