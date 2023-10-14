import { useEffect, useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '@/services/firebase'
import { useAppSelector } from '@/redux/store'
import { useNavigate } from 'react-router-dom'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button/button'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/use-toast'
import { useTranslation } from 'react-i18next'

interface Credentials {
    email: string
    password: string
}

export const Login = () => {
    const { register, handleSubmit } = useForm<Credentials>()
    const userId = useAppSelector((state) => state.user.id)
    const navigate = useNavigate()
    const { toast } = useToast()
    const { t } = useTranslation()
    const [loading, setLoading] = useState<boolean>(false)

    const onSubmit: SubmitHandler<Credentials> = async (data) => {
        setLoading(true)
        signInWithEmailAndPassword(auth, data.email, data.password)
            .catch((err) => {
                toast({ title: err.message ?? t('common.serverError') })
            })
            .finally(() => {
                setLoading(false)
            })
    }

    useEffect(() => {
        userId !== undefined && navigate('/')
    }, [userId, navigate])

    return (
        <div className="flex flex-col h-full justify-center w-2/3 mx-auto">
            <h1 className="font-serif text-center text-4xl mb-10">Login</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Label>{t('pages.login.email')}</Label>
                <Input
                    {...register('email')}
                    placeholder={`${t('pages.login.yourEmail')}...`}
                    className="mb-4"
                />
                <Label>{t('pages.login.password')}</Label>
                <div className="flex items-center gap-3">
                    <Input
                        {...register('password')}
                        type="password"
                        placeholder={`${t('pages.login.yourPassword')}...`}
                    />
                    <Button type="submit" className="px-10" disabled={loading}>
                        {t('pages.login.login')}
                    </Button>
                </div>
            </form>
        </div>
    )
}
