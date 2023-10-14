import { forwardRef, useState } from 'react'
import { Input, InputProps } from '@/components/ui/input'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useTranslation } from 'react-i18next'

export interface MultiSelectItem {
    label: string
    value: string
}

export interface MultiSelectProps extends InputProps {
    items: MultiSelectItem[]
    onSelectChange?: (items: MultiSelectItem[]) => void
}

export const MultiSelect = forwardRef<HTMLInputElement, MultiSelectProps>(
    ({ items, className, onSelectChange, ...props }, ref) => {
        const [selectedItems, setSelectedItems] = useState<MultiSelectItem[]>(
            []
        )
        const [inputFocused, setInputFocused] = useState<boolean>(false)
        const [menuHovered, setMenuHovered] = useState<boolean>(false)
        const menuOpen = inputFocused || menuHovered
        const { t } = useTranslation()

        const selectItem = (item: MultiSelectItem) => {
            if (selectedItems.some((i) => i.value === item.value)) {
                const newSelectedItems = selectedItems.filter(
                    (i) => i.value !== item.value
                )
                setSelectedItems(newSelectedItems)
                onSelectChange && onSelectChange(newSelectedItems)
            } else {
                setSelectedItems([...selectedItems, item])
                onSelectChange && onSelectChange([...selectedItems, item])
            }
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

                {selectedItems.length > 0 && (
                    <div className="flex gap-3 overflow-x-scroll no-scrollbar">
                        {selectedItems.map((item) => {
                            return (
                                <div
                                    key={item.value}
                                    className="flex gap-1 items-center bg-gray-200 rounded-sm px-2 py-1 text-sm font-semibold text-gray-700 mt-3"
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
                        className="absolute top-[100%] mt-3 rounded-md bg-gray-100 w-full flex flex-col overflow-y-scroll"
                        onMouseEnter={() => setMenuHovered(true)}
                        onMouseLeave={() => setMenuHovered(false)}
                    >
                        {items.length > 0 ? (
                            items.map((item) => {
                                return (
                                    <div
                                        key={item.value}
                                        className="py-2 px-3 transition-all hover:bg-gray-200"
                                        onClick={() => selectItem(item)}
                                    >
                                        <p className="cursor-pointer">
                                            {item.label}
                                        </p>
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
