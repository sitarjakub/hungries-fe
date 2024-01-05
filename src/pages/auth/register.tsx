import { useEffect, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { useToast } from '@/components/ui/use-toast'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/redux/store'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button/button'
import { useTranslation } from 'react-i18next'
import { UserService } from '@/services/users/users.service'
import { CookieService } from '@/services/cookies/cookies.service'
import { setCurrentUser } from '@/redux/user/user-slice.ts'

interface Credentials {
  displayName: string
  email: string
  password: string
  repeatPassword: string
}

export const Register = () => {
  const { register, handleSubmit } = useForm<Credentials>()
  const userId = useAppSelector((state) => state.user._id)
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { toast } = useToast()
  const { t } = useTranslation()
  const [loading, setLoading] = useState<boolean>(false)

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
      <h1 className="font-serif text-center text-4xl mb-10">
        {t('pages.register.register')}
      </h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Label>{t('pages.register.name')}</Label>
        <Input
          {...register('displayName')}
          placeholder={`${t('pages.register.namePlaceholder')}`}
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
        <div className="flex flex-col lg:flex-row items-center gap-3">
          <Input
            {...register('repeatPassword')}
            type="password"
            placeholder={`${t('pages.register.repeatPassword')}...`}
            className={'mb-4 lg:mb-0'}
          />
          <Button
            type="submit"
            variant="submit"
            className="w-full lg:w-auto px-10 flex items-center gap-3"
            disabled={loading}
          >
            {t('pages.register.register')}
          </Button>
        </div>
      </form>
    </div>
  )
}
