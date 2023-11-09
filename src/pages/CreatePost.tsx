import { SubmitHandler, useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useToast } from '@/components/ui/use-toast'
import { KeyboardEvent, useEffect, useRef, useState } from 'react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button/button'
import { Textarea } from '@/components/ui/textarea'
import {
    addDoc,
    arrayUnion,
    collection,
    doc,
    getDocs,
    limit,
    query,
    updateDoc,
    where,
} from 'firebase/firestore'
import { auth, db, storage } from '@/services/firebase'
import { ref, uploadBytes } from 'firebase/storage'
import { Camera } from 'lucide-react'
import {
    MultiSelect,
    MultiSelectItem,
} from '@/components/ui/multiselect/multiselect'
import { useTranslation } from 'react-i18next'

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

    const [uploadedPic, setUploadedPic] = useState<string>()
    const picUploadRef = useRef<HTMLInputElement>(null)

    const navigate = useNavigate()
    const { toast } = useToast()
    const { t } = useTranslation()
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
                description: data.description.replace(
                    /(?:\r\n|\r|\n)/g,
                    '<br>'
                ),
                ingredients: selectedIngredients.map((item) => item.value),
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
                                        title: err.message ?? t('common.serverError'),
                                        variant: 'destructive',
                                    })
                                })
                            })
                            .catch((err) => {
                                toast({
                                    title: err.message ?? t('common.serverError'),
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
                            toast({ title: err.message ?? t('common.serverError') })
                        })
                        .finally(() => {
                            setLoading(false)
                        })
                })
                .catch((err) => {
                    toast({ title: err.message ?? t('common.serverError') })
                    setLoading(false)
                })
        } else {
            toast({ title: t('pages.createPost.messages.notLogged') })
        }
    }

    const handlePicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.length === 1) {
            setUploadedPic(URL.createObjectURL(e.target.files[0]))
        }
    }

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault()
            addDoc(collection(db, 'ingredients'), {
                name: newIngredient.toLowerCase(),
            })
                .then(() => {
                    setIngredients([
                        ...ingredients,
                        {
                            value: newIngredient.toLowerCase(),
                            label:
                                newIngredient.charAt(0).toUpperCase() +
                                newIngredient.slice(1).toLowerCase(),
                        },
                    ])
                })
                .catch((err) => {
                    toast({
                        title: err.message ?? t('common.serverError'),
                        variant: 'destructive',
                    })
                })
        }
    }

    useEffect(() => {
        const q =
            newIngredient === ''
                ? query(collection(db, 'ingredients'), limit(10))
                : query(
                      collection(db, 'ingredients'),
                      where('name', '>=', newIngredient.toLowerCase()),
                      where(
                          'name',
                          '<=',
                          newIngredient.toLowerCase() + '\uf8ff'
                      ),
                      limit(10)
                  )

        getDocs(q).then((result) => {
            const newIngredients: MultiSelectItem[] = []
            result.forEach((doc) => {
                const data = doc.data()
                newIngredients.push({
                    label:
                        data.name.charAt(0).toUpperCase() + data.name.slice(1),
                    value: data.name,
                })
            })
            setIngredients(newIngredients)
        })
    }, [newIngredient])

    return (
        <div className="flex flex-col h-full justify-center w-2/3 mx-auto">
            <h1 className="font-serif text-center text-4xl mb-10">
                {t('pages.createPost.createPost')}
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
