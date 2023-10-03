import { SubmitHandler, useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useToast } from '@/components/ui/use-toast'
import { useRef, useState } from 'react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button/button'
import { Textarea } from '@/components/ui/textarea'
import {
    addDoc,
    arrayUnion,
    collection,
    doc,
    updateDoc,
} from 'firebase/firestore'
import { auth, db, storage } from '@/services/firebase'
import { ref, uploadBytes } from 'firebase/storage'
import { Camera } from 'lucide-react'

interface PostData {
    name: string
    description: string
    ingredient: string
}

export const CreatePost = () => {
    const { register, watch, resetField, handleSubmit } = useForm<PostData>()
    const ingredient = watch('ingredient')
    const [ingredients, setIngredients] = useState<string[]>([])
    const [uploadedPic, setUploadedPic] = useState<string>()
    const picUploadRef = useRef<HTMLInputElement>(null)

    const navigate = useNavigate()
    const { toast } = useToast()
    const [loading, setLoading] = useState<boolean>(false)

    const onSubmit: SubmitHandler<PostData> = async (data) => {
        const user = auth.currentUser ?? false
        if (user) {
            setLoading(true)

            addDoc(collection(db, 'posts'), {
                name: data.name,
                author: {
                    id: user.uid,
                    email: user.email,
                },
                description: data.description,
                ingredients: ingredients,
                likes: [],
                comments: [],
            })
                .then(async (docRef) => {
                    if (picUploadRef.current?.files?.length === 1) {
                        const storageRef = ref(
                            storage,
                            `${user.uid}/${docRef.id}`
                        )
                        await uploadBytes(
                            storageRef,
                            picUploadRef.current.files[0]
                        )
                            .then((uploadResult) => {
                                updateDoc(docRef, {
                                    image: uploadResult.ref.fullPath,
                                }).catch((err) => {
                                    toast({
                                        title: err.message ?? 'Server error',
                                        variant: 'destructive',
                                    })
                                })
                            })
                            .catch((err) => {
                                toast({
                                    title: err.message ?? 'Server error',
                                    variant: 'destructive',
                                })
                            })
                    }

                    const userRef = doc(db, 'users', user.uid)
                    updateDoc(userRef, {
                        posts: arrayUnion(docRef.id),
                    })
                        .then(() => {
                            navigate('/profile')
                            toast({ title: 'Post saved' })
                        })
                        .catch((err) => {
                            toast({ title: err.message ?? 'Server error' })
                        })
                        .finally(() => {
                            setLoading(false)
                        })
                })
                .catch((err) => {
                    toast({ title: err.message ?? 'Server error' })
                    setLoading(false)
                })
        } else {
            toast({ title: "You're not logged in" })
        }
    }

    const addIngredient = () => {
        const lowerIngredient = ingredient.toLocaleLowerCase()

        if (ingredients.includes(lowerIngredient)) {
            toast({ title: `${lowerIngredient} already included` })
        } else {
            setIngredients((prev) => [...prev, lowerIngredient])
            resetField('ingredient')
        }
    }

    const handlePicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.length === 1) {
            setUploadedPic(URL.createObjectURL(e.target.files[0]))
        }
    }

    const removeIngredient = (ingr: string) => {
        const newIngredients = ingredients.filter((item) => item !== ingr)
        setIngredients(newIngredients)
    }

    return (
        <div className="flex flex-col h-full justify-center w-2/3 mx-auto">
            <h1 className="font-serif text-center text-4xl mb-10">
                Create post
            </h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <span
                    onClick={() => picUploadRef.current?.click()}
                    className="mb-8 mx-auto flex items-center justify-center h-32 w-32 rounded-md bg-gray-100 cursor-pointer bg-center bg-cover"
                    style={{ backgroundImage: `url(${uploadedPic})` }}
                >
                    {uploadedPic === undefined && (
                        <Camera className="stroke-gray-300" size={'4rem'} />
                    )}
                </span>
                <Input
                    id="uploadPicInput"
                    ref={picUploadRef}
                    onChange={(e) => {
                        handlePicChange(e)
                    }}
                    type="file"
                    multiple={false}
                    className="hidden"
                />

                <Label>Name</Label>
                <Input
                    {...register('name')}
                    placeholder="Name..."
                    className="mb-4"
                />
                <Label>Description</Label>
                <Textarea
                    {...register('description')}
                    placeholder="Description..."
                    className="mb-4"
                />
                <Label>Ingredients</Label>
                <div className="flex items-center gap-3">
                    <Input
                        {...register('ingredient')}
                        placeholder="Ingredient..."
                    />
                    <Button
                        variant={'secondary'}
                        type="button"
                        className="px-10"
                        onClick={addIngredient}
                    >
                        Add
                    </Button>
                </div>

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

                <Button
                    type="submit"
                    className="w-full mt-6"
                    disabled={loading}
                >
                    Create post
                </Button>
            </form>
        </div>
    )
}
