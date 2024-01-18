import { useEffect, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { useToast } from '@/components/ui/use-toast'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/redux/store'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button/button'
import { useTranslation } from 'react-i18next'
import { UserService } from '@/services/users/users.service'
import { CookieService } from '@/services/cookies/cookies.service'
import { setCurrentUser } from '@/redux/user/user-slice.ts'
import { PasswordField } from '@/components/ui/password-field.tsx'

interface Credentials {
  displayName: string
  email: string
  password: string
  repeatPassword: string
}

export const Register = () => {
  const { register, handleSubmit, watch } = useForm<Credentials>()
  const userId = useAppSelector((state) => state.user._id)
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { toast } = useToast()
  const { t } = useTranslation()
  const [loading, setLoading] = useState<boolean>(false)
  const password = watch('password', '')

  const onSubmit: SubmitHandler<Credentials> = (data) => {
    if (data.password === data.repeatPassword) {
      setLoading(true)
      UserService.register(data)
        .then((res) => {
          dispatch(setCurrentUser(res.user))
          CookieService.setAccessToken(res.accessToken)
          CookieService.setRefreshToken(res.refreshToken)
          toast({
            title: t('pages.register.messages.success'),
            description: t('pages.register.messages.welcome'),
            variant: 'success',
          })
          navigate('/')
        })
        .catch((err) => {
          toast({
            title: err.title,
            description: err.message,
            variant: 'error',
          })
        })
        .finally(() => {
          setLoading(false)
        })
    } else {
      toast({
        description: t('pages.register.messages.passwordsDontMatch'),
        variant: 'error',
      })
    }
  }

  useEffect(() => {
    userId !== undefined && navigate('/')
  }, [userId, navigate])

  return (
    <div className="flex flex-col h-full justify-center px-8 sm:w-2/3 sm:px-0 mx-auto">
      <h1 className="text-center text-4xl mb-10">
        {t('pages.register.register')}
      </h1>
      <form onSubmit={handleSubmit(onSubmit)} className={'flex flex-col gap-6'}>
        <Input {...register('displayName')} label={t('pages.register.name')} />
        <Input {...register('email')} label={t('pages.register.email')} />
        <PasswordField
          {...register('password')}
          label={t('pages.register.password')}
          strongPassword={password.length >= 6}
        />
        <PasswordField
          {...register('repeatPassword')}
          label={t('pages.register.repeatPassword')}
        />
        <Button type="submit" variant="submit" size="md" disabled={loading}>
          {t('pages.register.register')}
        </Button>
      </form>
    </div>
  )
}
