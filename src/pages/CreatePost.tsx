import { SubmitHandler, useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useToast } from '@/components/ui/use-toast'
import { ChangeEvent, KeyboardEvent, useEffect, useRef, useState } from 'react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button/button'
import { Textarea } from '@/components/ui/textarea'
import { Camera } from 'lucide-react'
import {
    MultiSelect,
    MultiSelectItem,
} from '@/components/ui/multiselect/multiselect'
import { useTranslation } from 'react-i18next'
import { PostService } from '@/services/posts/post.service'
import { IngredientsService } from '@/services/ingredients/ingredients.service'
import { useAppSelector } from '@/redux/store'

interface PostData {
    name: string
    description: string
    ingredient: string
}

export const CreatePost = () => {
    const { register, handleSubmit } = useForm<PostData>()

    const [newIngredient, setNewIngredient] = useState<string>('')
    const [ingredients, setIngredients] = useState<MultiSelectItem[]>([])
    const [selectedIngredients, setSelectedIngredients] = useState<
        MultiSelectItem[]
    >([])

    const [uploadedPic, setUploadedPic] = useState<File>()
    const picUploadRef = useRef<HTMLInputElement>(null)

    const navigate = useNavigate()
    const { toast } = useToast()
    const { t } = useTranslation()
    const currentUser = useAppSelector((state) => state.user)
    const [loading, setLoading] = useState<boolean>(false)

    const onSubmit: SubmitHandler<PostData> = async (data) => {
        setLoading(true)
        PostService.createPost({
            ...data,
            ingredients: selectedIngredients.map((i) => i.value),
        })
            .then((res) => {
                if (res.post) {
                    if (uploadedPic) {
                        PostService.uploadPostPicture(
                            res.post._id,
                            uploadedPic
                        ).then(() => {
                            toast({
                                title: t(
                                    'pages.createPost.messages.postCreated'
                                ),
                            })
                            navigate('/')
                        })
                    } else {
                        toast({
                            title: t('pages.createPost.messages.postCreated'),
                        })
                        navigate('/')
                    }
                } else {
                    toast({
                        variant: 'destructive',
                        title: t('common.serverError'),
                    })
                }
            })
            .catch((err) => {
                toast({
                    variant: 'destructive',
                    title: err.message ?? t('common.serverError'),
                })
            })
            .finally(() => {
                setLoading(false)
            })
    }

    const handlePicChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.length === 1) {
            setUploadedPic(e.target.files[0])
        }
    }

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault()

            if (currentUser._id !== undefined) {
                IngredientsService.postIngredient({
                    name: newIngredient,
                    authorId: currentUser._id,
                })
                    .then((res) => {
                        if (res) {
                            setIngredients([
                                ...ingredients,
                                {
                                    value: res.name,
                                    label: res.name,
                                },
                            ])
                            setSelectedIngredients([
                                ...selectedIngredients,
                                {
                                    value: res.name,
                                    label: res.name,
                                },
                            ])
                            setNewIngredient('')
                        } else {
                            toast({
                                variant: 'destructive',
                                title: t('common.serverError'),
                            })
                        }
                    })
                    .catch((err) => {
                        toast({
                            variant: 'destructive',
                            title: err.message ?? t('common.serverError'),
                        })
                    })
            } else {
                toast({
                    variant: 'destructive',
                    title: t('pages.createPost.messages.notLoggedIn'),
                })
            }
        }
    }

    useEffect(() => {
        IngredientsService.getIngredients(
            newIngredient !== '' ? newIngredient : undefined
        )
            .then((res) => {
                if (res.ingredients.length > 0)
                    setIngredients(
                        res.ingredients.map((i) => ({
                            value: i,
                            label: i.charAt(0).toUpperCase() + i.slice(1),
                        }))
                    )
            })
            .catch((err) => {
                toast({
                    variant: 'destructive',
                    title: err.message ?? t('common.serverError'),
                })
            })
        setIngredients([])
    }, [newIngredient, t, toast])

    return (
        <div className="flex flex-col h-full justify-center w-2/3 mx-auto">
            <h1 className="font-serif text-center text-4xl mb-10">
                {t('pages.createPost.createPost')}
            </h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <span
                    onClick={() => picUploadRef.current?.click()}
                    className="mb-8 mx-auto flex items-center justify-center h-32 w-32 rounded-md bg-gray-100 cursor-pointer bg-center bg-cover"
                    style={{
                        backgroundImage:
                            uploadedPic !== undefined
                                ? `url(${URL.createObjectURL(uploadedPic)})`
                                : 'none',
                    }}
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

                <Label>{t('pages.createPost.name')}</Label>
                <Input
                    {...register('name')}
                    placeholder={`${t('pages.createPost.name')}...`}
                    className="mb-4"
                />
                <Label>{t('pages.createPost.description')}</Label>
                <Textarea
                    {...register('description')}
                    placeholder={`${t('pages.createPost.description')}...`}
                    className="mb-4 h-72 resize-none"
                />
                <Label>{t('pages.createPost.ingredients')}</Label>
                <MultiSelect
                    items={ingredients}
                    onSelectChange={(items) => setSelectedIngredients(items)}
                    value={newIngredient}
                    onChange={(e) => setNewIngredient(e.target.value)}
                    onKeyDown={handleKeyDown}
                />

                <Button
                    type="submit"
                    className="w-full mt-6"
                    disabled={loading}
                >
                    {t('pages.createPost.createPost')}
                </Button>
            </form>
        </div>
    )
}
