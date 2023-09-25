import { useEffect, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button/button'
import { useToast } from '@/components/ui/use-toast'
import { collection, getDocs, limit, query, where } from 'firebase/firestore'
import { db } from '@/services/firebase'
import { IPost } from '@/services/posts/posts.interface'
import { Post } from '@/components/ui/post/Post'
import { SkeletonPost } from '@/components/ui/skeletons/SkeletonPost'

export const Homepage = () => {
    const [ingredients, setIngredients] = useState<string[]>([])

    const { toast } = useToast()
    const { register, handleSubmit, reset } = useForm<{ ingredient: string }>()

    const [posts, setPosts] = useState<IPost[]>([])

    const onSubmit: SubmitHandler<{ ingredient: string }> = async (data) => {
        const loweredIngredient = data.ingredient.toLowerCase()

        if (ingredients.includes(loweredIngredient)) {
            toast({ title: 'Ingredient already included' })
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
        const q =
            ingredients.length > 0
                ? query(
                      collection(db, 'posts'),
                      where('ingredients', 'array-contains-any', ingredients)
                  )
                : query(collection(db, 'posts'), limit(10))

        getDocs(q)
            .then((result) => {
                setPosts([])
                if (result.empty) {
                    toast({ title: 'Nothing found' })
                } else {
                    result.forEach((doc) => {
                        setPosts((prev) => [
                            ...prev,
                            {
                                id: doc.id,
                                ...doc.data(),
                            } as IPost,
                        ])
                    })
                }
            })
            .catch((err) => {
                toast({ title: err.message ?? 'Server error' })
            })
    }, [ingredients, toast])

    return (
        <div className="flex flex-col h-full justify-center w-2/3 mx-auto py-[100px]">
            <h1 className="text-center text-4xl mb-10">Hungries</h1>

            <form onSubmit={handleSubmit(onSubmit)}>
                <Label>Type available ingredients:</Label>
                <div className="flex items-center mt-1">
                    <Input
                        {...register('ingredient')}
                        placeholder="Eggs.."
                        className="rounded-r-none"
                    />
                    <Button type="submit" className="rounded-l-none px-10">
                        Add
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

            <div className="flex flex-col w-full gap-8 mt-10">
                {posts.length > 0
                    ? posts.map((post) => {
                          return <Post post={post} key={post.id} />
                      })
                    : [...Array(3)].map((_, i) => <SkeletonPost key={i} />)}
            </div>
        </div>
    )
}
