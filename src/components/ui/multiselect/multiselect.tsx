import { forwardRef, useState } from 'react'
import { Input, InputProps } from '@/components/ui/input'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useTranslation } from 'react-i18next'
import { cx } from 'class-variance-authority'

export interface MultiSelectItem {
  label: string
  value: string
  selected: boolean
  color?: string
}

export interface MultiSelectProps extends InputProps {
  items: MultiSelectItem[]
  onSelectChange?: (items: MultiSelectItem[]) => void
}

export const MultiSelect = forwardRef<HTMLInputElement, MultiSelectProps>(
  ({ items, className, onSelectChange, ...props }, ref) => {
    const [inputFocused, setInputFocused] = useState<boolean>(false)
    const [menuHovered, setMenuHovered] = useState<boolean>(false)
    const menuOpen = inputFocused || menuHovered
    const { t } = useTranslation()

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

    return (
      <div className="relative">
        <Input
          ref={ref}
          className={cn('', className)}
          onFocus={() => setInputFocused(true)}
          onBlur={() => setInputFocused(false)}
          {...props}
        />

        {items.some((i) => i.selected) && (
          <div className="flex gap-3 overflow-x-scroll no-scrollbar">
            {items
              .filter((i) => i.selected)
              .map((item) => {
                return (
                  <div
                    key={item.value}
                    className={cx(
                      'flex gap-1 items-center rounded-sm px-2 py-1 text-sm font-semibold text-gray-700 mt-3',
                      item.color ? '' : 'bg-gray-200'
                    )}
                    style={item.color ? { backgroundColor: item.color } : {}}
                  >
                    <p>{item.label}</p>
                    <span onClick={() => selectItem(item)}>
                      <X className="h-4 cursor-pointer" />
                    </span>
                  </div>
                )
              })}
          </div>
        )}

        {menuOpen && (
          <div
            className="absolute top-[100%] mt-3 rounded-xl bg-gray-100 w-full flex flex-col overflow-y-scroll no-scrollbar z-50 shadow-2xl"
            onMouseEnter={() => setMenuHovered(true)}
            onMouseLeave={() => setMenuHovered(false)}
          >
            {items.length > 0 ? (
              items
                .filter((i) => !i.selected)
                .map((item) => {
                  return (
                    <div
                      key={item.value}
                      className="py-2 px-3 transition-all hover:bg-gray-200"
                      onClick={() => selectItem(item)}
                    >
                      <p className="cursor-pointer">{item.label}</p>
                    </div>
                  )
                })
            ) : (
              <div className="py-2 px-3">
                <p>{t('components.multiSelect.noItems')}</p>
              </div>
            )}
          </div>
        )}
      </div>
    )
  }
)
