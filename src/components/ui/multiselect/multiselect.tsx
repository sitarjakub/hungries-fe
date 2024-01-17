import { ChangeEvent, KeyboardEvent, useState } from 'react'
import { Input } from '@/components/ui/input'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils.ts'
import { Checkbox } from '@/components/ui/checkbox.tsx'
import { ChevronsUpDown, Plus, Search, X } from 'lucide-react'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover.tsx'
import { Button } from '@/components/ui/button/button.tsx'

export interface MultiSelectItem {
  label: string
  value: string
  selected: boolean
  color?: string
}

export interface MultiSelectProps {
  label?: string
  items: MultiSelectItem[]
  onSelectChange?: (items: MultiSelectItem[]) => void
  onSearchChange?: (search: string) => void
  onAddItem?: (item: string) => void
}

export const MultiSelect = ({
  items,
  onSelectChange,
  onAddItem,
  onSearchChange,
  label,
  ...props
}: MultiSelectProps) => {
  const { t } = useTranslation()
  const [search, setSearch] = useState<string>('')

  const sortedItems = items.sort((a) => {
    return a.selected ? -1 : 1
  })

  const selectItem = (item: MultiSelectItem) => {
    const currentItems = items.filter((i) => i.value !== item.value)
    onSelectChange &&
      onSelectChange([
        ...currentItems,
        {
          ...item,
          selected: !item.selected,
        },
      ])
  }

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value)
    onSearchChange && onSearchChange(e.target.value)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && search !== '' && onAddItem !== undefined) {
      onAddItem(search)
    }
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <div
          className={cn(
            'group relative h-[45px] w-full cursor-pointer',
            label !== undefined && 'mt-[5px]'
          )}
        >
          {label !== undefined && (
            <label
              className={
                'absolute top-0 left-0 z-20 text-[12px] translate-x-[14px] translate-y-[-9px] transition-transform text-gray-500'
              }
            >
              {label}
            </label>
          )}
          <fieldset
            className={cn(
              'absolute left-0 border border-black rounded-md w-full pl-2 transition-colors group-hover:bg-gray-100',
              label === undefined ? 'h-[45px] top-0' : 'h-[50px] top-[-5px]'
            )}
          >
            {label !== undefined && (
              <legend className="block h-[11px]">
                <span className="px-[5px] text-[12px] inline-block opacity-0">
                  {label}
                </span>
              </legend>
            )}
          </fieldset>

          <ChevronsUpDown
            size={'1.3rem'}
            className={
              'absolute top-1/2 right-4 translate-y-[-50%] stroke-gray-700'
            }
          />

          {items.some((i) => i.selected) && (
            <div className="absolute top-1/2 translate-y-[-50%] left-4 right-4 flex gap-3 overflow-x-auto no-scrollbar whitespace-nowrap">
              {items
                .filter((i) => i.selected)
                .map((item) => (
                  <Button
                    key={item.value}
                    type={'button'}
                    onClick={(e) => {
                      e.stopPropagation()
                      selectItem(item)
                    }}
                    className={cn(
                      'flex gap-1 flex-shrink-0 items-center rounded-sm px-2 py-1 text-xs font-semibold text-gray-700 hover:brightness-90 hover:line-through transition-all cursor-pointer',
                      item.color === undefined
                        ? 'bg-gray-200'
                        : `bg-[${item.color}]`
                    )}
                    style={item.color ? { backgroundColor: item.color } : {}}
                  >
                    <p>{item.label}</p>
                    <span onClick={() => selectItem(item)}>
                      <X className="h-4 cursor-pointer" />
                    </span>
                  </Button>
                ))}
            </div>
          )}
        </div>
      </PopoverTrigger>

      <PopoverContent className="mt-2 rounded-md bg-white border border-black flex flex-col overflow-y-scroll no-scrollbar z-50 shadow-2xl">
        <Input
          value={search}
          onChange={handleSearchChange}
          onKeyDown={handleKeyDown}
          fieldSetClassName={'border-x-0 border-t-0'}
          startAdornment={
            onAddItem !== undefined && search !== '' ? (
              <Button
                size={'icon'}
                className={'bg-success p-1'}
                onClick={() => onAddItem(search)}
              >
                <Plus className={'stroke-white'} size={'1.2rem'} />
              </Button>
            ) : (
              <Search />
            )
          }
          {...props}
        />
        {sortedItems.length > 0 ? (
          sortedItems.map((item) => {
            return (
              <div
                key={item.value}
                className="flex items-center gap-2 py-2 px-3 transition-all hover:bg-gray-100"
                onClick={() => selectItem(item)}
              >
                <Checkbox checked={item.selected} />
                <p className="cursor-pointer">{item.label}</p>
              </div>
            )
          })
        ) : (
          <div className="py-2 px-3">
            <p>{t('components.multiSelect.noItems')}</p>
          </div>
        )}
      </PopoverContent>
    </Popover>
  )
}
