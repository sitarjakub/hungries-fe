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

export interface SpecificMultiSelectProps {
  label?: string
  onChange?: (newIngredients: MultiSelectItem[]) => void
  canAdd?: boolean
  defaultValue?: MultiSelectItem[]
}
