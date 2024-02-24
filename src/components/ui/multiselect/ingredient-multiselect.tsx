import { MultiSelect } from '@/components/ui/multiselect/multiselect.tsx'
import { IngredientsService } from '@/services/ingredients/ingredients.service.ts'
import { useEffect, useState } from 'react'
import { toast } from '@/components/ui/use-toast.ts'
import { useTranslation } from 'react-i18next'
import {
  MultiSelectItem,
  SpecificMultiSelectProps,
} from '@/components/ui/multiselect/multiselect.interface.ts'

export const IngredientMultiselect = ({
  canAdd,
  onChange,
  defaultValue,
  ...props
}: SpecificMultiSelectProps) => {
  const { t } = useTranslation()
  const [ingredients, setIngredients] = useState<MultiSelectItem[]>(
    defaultValue ?? []
  )

  const createNewIngredient = (newIngredient: string) => {
    if (ingredients.some((i) => i.value === newIngredient.toLowerCase())) {
      const newMultiselectItems = ingredients.map((i) =>
        i.value === newIngredient.toLowerCase()
          ? {
              ...i,
              selected: true,
            }
          : i
      )
      setIngredients(newMultiselectItems)
      return
    }

    IngredientsService.postIngredient({
      value: newIngredient,
    })
      .then((res) => {
        setIngredients((prev) => [
          ...prev,
          {
            value: res.value,
            label: res.value.charAt(0).toUpperCase() + res.value.slice(1),
            selected: true,
          },
        ])
      })
      .catch((err) => {
        toast({
          variant: 'error',
          title: err.message ?? t('common.errors.server'),
        })
      })
  }

  const fetchIngredients = (
    newIngredient?: string,
    currentIngredients?: MultiSelectItem[]
  ) => {
    const newIngredients = currentIngredients ?? ingredients

    IngredientsService.getIngredients(
      newIngredient,
      5,
      newIngredients.filter((i) => i.selected).map((i) => i.value)
    )
      .then((res) => {
        const newMultiselectItems = newIngredients.filter((i) => i.selected)
        res.forEach((ingredient) => {
          if (!newMultiselectItems.some((i) => i.value === ingredient.value)) {
            newMultiselectItems.push({
              value: ingredient.value,
              label:
                ingredient.value.charAt(0).toUpperCase() +
                ingredient.value.slice(1),
              selected: false,
            })
          }
        })
        setIngredients(newMultiselectItems)
      })
      .catch((err) => {
        toast({
          variant: 'error',
          title: err.message ?? t('common.errors.server'),
        })
      })
  }

  useEffect(() => {
    fetchIngredients()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <MultiSelect
      items={ingredients}
      onSelectChange={(newIngredients) => {
        onChange !== undefined && onChange(newIngredients)
        setIngredients(newIngredients)
        fetchIngredients(undefined, newIngredients)
      }}
      onSearchChange={fetchIngredients}
      onAddItem={canAdd === true ? createNewIngredient : undefined}
      {...props}
    />
  )
}
