import { useEffect, useState } from 'react'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth, db } from '@/services/firebase'
import { SubmitHandler, useForm } from 'react-hook-form'
import { useToast } from '@/components/ui/use-toast'
import { useNavigate } from 'react-router-dom'
import { useAppSelector } from '@/redux/store'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button/button'
import { doc, setDoc } from 'firebase/firestore'
import { useTranslation } from 'react-i18next'

interface Credentials {
    displayName: string
    email: string
    password: string
    repeatPassword: string
}

export const Register = () => {
    const { register, handleSubmit } = useForm<Credentials>()
    const userId = useAppSelector((state) => state.user.id)
    const navigate = useNavigate()
    const { toast } = useToast()
    const { t } = useTranslation()
    const [loading, setLoading] = useState<boolean>(false)

    const onSubmit: SubmitHandler<Credentials> = (data) => {
        if (data.password === data.repeatPassword) {
            setLoading(true)
            createUserWithEmailAndPassword(auth, data.email, data.password)
                .then((user) => {
                    setDoc(doc(db, 'users', user.user.uid), {
                        displayName: data.displayName,
                        email: data.email,
                        posts: [],
                    })
                        .then(() => {
                            toast({ title: t('pages.register.messages.success') })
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
            toast({ title: t('pages.register.messages.passwordsDontMatch') })
        }
    }

    useEffect(() => {
        userId !== undefined && navigate('/')
    }, [userId, navigate])

    return (
        <div className="flex flex-col h-full justify-center w-2/3 mx-auto">
            <h1 className="font-serif text-center text-4xl mb-10">{t('pages.register.register')}</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Label>{t('pages.register.name')}</Label>
                <Input
                    {...register('displayName')}
                    placeholder={`${t('pages.register.namePlaceholder')}...`}
                    className="mb-4"
                />
                <Label>{t('pages.register.email')}</Label>
                <Input
                    {...register('email')}
                    placeholder={`${t('pages.register.yourEmail')}...`}
                    className="mb-4"
                />
                <Label>{t('pages.register.password')}</Label>
                <Input
                    {...register('password')}
                    type="password"
                    placeholder={`${t('pages.register.yourPassword')}...`}
                    className="mb-4"
                />
                <Label>{t('pages.register.repeatPassword')}</Label>
                <div className="flex items-center">
                    <Input
                        {...register('repeatPassword')}
                        type="password"
                        placeholder={`${t('pages.register.repeatPassword')}...`}
                    />
                    <Button type="submit" className="px-10" disabled={loading}>
                        {t('pages.register.register')}
                    </Button>
                </div>
            </form>
        </div>
    )
}
