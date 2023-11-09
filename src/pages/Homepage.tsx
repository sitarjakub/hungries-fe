import { useEffect, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button/button'
import { useToast } from '@/components/ui/use-toast'
import { Query, collection, limit, query, where } from 'firebase/firestore'
import { db } from '@/services/firebase'
import { PostList } from '@/components/ui/post/PostList'
import { useTranslation } from 'react-i18next'

export const Homepage = () => {
    const [ingredients, setIngredients] = useState<string[]>([])

    const { toast } = useToast()
    const { t } = useTranslation()
    const { register, handleSubmit, reset } = useForm<{ ingredient: string }>()
    const [searchQuery, setSearchQuery] = useState<Query>(
        query(collection(db, 'posts'), limit(10))
    )

    const onSubmit: SubmitHandler<{ ingredient: string }> = async (data) => {
        const loweredIngredient = data.ingredient.toLowerCase()

        if (ingredients.includes(loweredIngredient)) {
            toast({ title: t('pages.homepage.messages.alreadyIncluded') })
        } else {
            setIngredients((prev) => [...prev, loweredIngredient])
            reset()
        }
    }

    const removeIngredient = (ingr: string) => {
        const newIngredients = ingredients.filter((item) => item !== ingr)
        setIngredients(newIngredients)
    }

    useEffect(() => {
        setSearchQuery(
            ingredients.length > 0
                ? query(
                      collection(db, 'posts'),
                      where('ingredients', 'array-contains-any', ingredients)
                  )
                : query(collection(db, 'posts'), limit(10))
        )
    }, [ingredients, toast])

    return (
        <div className="flex flex-col h-full justify-center w-2/3 mx-auto py-[100px]">
            <h1 className="text-center text-4xl mb-10">Hungries</h1>

            <form onSubmit={handleSubmit(onSubmit)}>
                <Label>{t('pages.homepage.searchLabel')}</Label>
                <div className="flex items-center gap-3 mt-1">
                    <Input {...register('ingredient')} placeholder={`${t('pages.homepage.searchPlaceholder')}...`} />
                    <Button type="submit" className="px-10">
                        {t('pages.homepage.add')}
                    </Button>
                </div>
            </form>

            {ingredients.length > 0 && (
                <div className="flex items-center gap-3 mt-3">
                    {ingredients.map((ingr) => {
                        return (
                            <p
                                className="text-xs cursor-pointer"
                                key={ingr}
                                onClick={() => removeIngredient(ingr)}
                            >
                                {ingr}
                            </p>
                        )
                    })}
                </div>
            )}

            <PostList query={searchQuery} />
        </div>
    )
}
