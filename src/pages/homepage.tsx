import { KeyboardEvent, useEffect, useRef, useState } from 'react'
import { useToast } from '@/components/ui/use-toast'
import { PostList } from '@/components/ui/post/post-list.tsx'
import { useTranslation } from 'react-i18next'
import {
  MultiSelect,
  MultiSelectItem,
} from '@/components/ui/multiselect/multiselect.tsx'
import { IngredientsService } from '@/services/ingredients/ingredients.service.ts'

export const Homepage = () => {
  const [ingredients, setIngredients] = useState<MultiSelectItem[]>([])
  const [newIngredient, setNewIngredient] = useState<string>('')

  const placeholders = ['Eggs', 'Chicken', 'Rice', 'Potatoes', 'Salmon']
  const [placeholder, setPlaceholder] = useState('')

  const placeholderListIndex = useRef(0)
  const placeholderIndex = useRef(0)

  const { toast } = useToast()
  const { t } = useTranslation()

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      if (newIngredient === '') return

      const ingredientExists = ingredients.some(
        (i) => i.value === newIngredient.toLowerCase()
      )
      if (ingredientExists) {
        const newMultiselectItems = ingredients.map((i) =>
          i.value === newIngredient.toLowerCase()
            ? {
                ...i,
                selected: true,
              }
            : i
        )
        setIngredients(newMultiselectItems)
      }

      setNewIngredient('')
    }
  }

  useEffect(() => {
    const interval = setInterval(() => {
      if (placeholderListIndex.current >= placeholders.length)
        placeholderListIndex.current = 0

      if (
        placeholderIndex.current <
        placeholders[placeholderListIndex.current].length
      ) {
        setPlaceholder(
          (prevText) =>
            prevText +
            placeholders[placeholderListIndex.current][placeholderIndex.current]
        )
        placeholderIndex.current++
      } else {
        placeholderIndex.current = 0
        placeholderListIndex.current++
        setPlaceholder('')
      }
    }, 500)

    return () => clearInterval(interval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    IngredientsService.getIngredients(newIngredient, 5)
      .then((res) => {
        const newMultiselectItems = ingredients.filter((i) => i.selected)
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [newIngredient, t, toast])

  return (
    <div className="flex flex-col h-full justify-center w-2/3 mx-auto py-[100px]">
      <h1 className="text-center text-4xl mb-10">Hungries</h1>

      <MultiSelect
        items={ingredients}
        onSelectChange={setIngredients}
        value={newIngredient}
        onChange={(e) => setNewIngredient(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={`${placeholder}_`}
      />

      <PostList
        ingredients={ingredients.filter((i) => i.selected).map((i) => i.value)}
      />
    </div>
  )
}
