import { HTMLEditorToolbar } from '@/components/ui/editor/toolbar/toolbar.interface.ts'
import { Button } from '@/components/ui/button/button.tsx'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select.tsx'

export const Toolbar = ({ buttons }: HTMLEditorToolbar) => {
  return (
    <div className={'flex items-center gap-4 p-2 bg-secondary rounded-t-lg'}>
      {buttons.map((item, index) => {
        if (item === 'divider') {
          return (
            <span key={index} className={'text-white'}>
              |
            </span>
          )
        }

        if ('items' in item) {
          return (
            <Select
              key={index}
              onValueChange={item.onChange}
              defaultValue={item.items[0].value}
            >
              <SelectTrigger
                className={
                  'bg-transparent text-secondary-foreground p-0 border-0 gap-2'
                }
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {item.items.map((selectItem, selectIndex) => (
                  <SelectItem key={selectIndex} value={selectItem.value}>
                    {selectItem.text}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )
        }

        return (
          <Button
            key={index}
            size={'icon'}
            onClick={(e) => {
              e.preventDefault()
              item.action()
            }}
            className={'hover:scale-125 transition-transform'}
          >
            {item.icon}
          </Button>
        )
      })}
    </div>
  )
}
