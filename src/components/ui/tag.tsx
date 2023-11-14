import { ITag } from '@/services/tags/tags.interface.ts'

export const Tag = ({ tag }: { tag: ITag }) => {
  return (
    <span
      className="text-sm rounded-md p-1"
      style={{ backgroundColor: tag.color }}
    >
      #{tag.name}
    </span>
  )
}
