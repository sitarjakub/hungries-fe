import { useState } from 'react'
import { PostList } from '@/components/ui/post/post-list.tsx'
import { useTranslation } from 'react-i18next'
import { IngredientMultiselect } from '@/components/ui/multiselect/ingredient-multiselect.tsx'
import { MultiSelectItem } from '@/components/ui/multiselect/multiselect.interface.ts'
import logo from '@/assets/logo.svg'
export const Homepage = () => {
  const { t } = useTranslation()
  const [ingredients, setIngredients] = useState<MultiSelectItem[]>([])

  return (
    <div className="flex flex-col h-full justify-center px-8 sm:w-2/3 sm:px-0 mx-auto py-[100px]">
      <img src={logo} alt={'logo'} className={'max-h-24 mb-12'} />

      <IngredientMultiselect
        label={t('pages.homepage.searchLabel')}
        onChange={setIngredients}
      />

      <PostList
        ingredients={ingredients.filter((i) => i.selected).map((i) => i.value)}
        verified={true}
      />
    </div>
  )
}
