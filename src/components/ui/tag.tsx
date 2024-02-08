import { ITag } from '@/services/tags/tags.interface.ts'
import { cn } from '@/lib/utils.ts'

export const Tag = ({ tag, className }: { tag: ITag; className?: string }) => {
  return (
    <span
      className={cn(
        'text-sm rounded-md p-1 min-w-[150px] text-text-primary text-center border-2 border-text-primary',
        className
      )}
      style={{ backgroundColor: tag.color }}
    >
      #{tag.name}
    </span>
  )
}
