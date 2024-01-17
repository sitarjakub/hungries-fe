import { useState } from 'react'
import { useAppDispatch } from '@/redux/store'
import { useNavigate } from 'react-router-dom'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button/button'
import { useToast } from '@/components/ui/use-toast'
import { useTranslation } from 'react-i18next'
import { UserService } from '@/services/users/users.service'
import { CookieService } from '@/services/cookies/cookies.service'
import { setCurrentUser } from '@/redux/user/user-slice.ts'
import { Input } from '@/components/ui/input.tsx'
import { PasswordField } from '@/components/ui/password-field.tsx'

interface Credentials {
  email: string
  password: string
}

export const Login = () => {
  const { register, handleSubmit } = useForm<Credentials>()
  const navigate = useNavigate()
  const { toast } = useToast()
  const { t } = useTranslation()
  const dispatch = useAppDispatch()
  const [loading, setLoading] = useState<boolean>(false)

  const onSubmit: SubmitHandler<Credentials> = async (data) => {
    setLoading(true)
    UserService.login(data)
      .then((res) => {
        CookieService.setAccessToken(res.accessToken)
        CookieService.setRefreshToken(res.refreshToken)
        dispatch(setCurrentUser(res.user))
        navigate('/')
      })
      .catch((err) => {
        if (err.statusCode === 401) {
          toast({
            description: t('pages.login.messages.wrongCredentials'),
            variant: 'error',
          })
        } else {
          toast({
            description: err.message ?? t('common.errors.server'),
            variant: 'error',
          })
        }
      })
      .finally(() => {
        setLoading(false)
      })
  }

  return (
    <div className="flex flex-col h-full justify-center px-8 sm:w-2/3 sm:px-0 mx-auto">
      <h1 className="text-center text-4xl mb-10">{t('pages.login.login')}</h1>
      <form onSubmit={handleSubmit(onSubmit)} className={'flex flex-col gap-6'}>
        <Input {...register('email')} label={t('pages.login.email')} />

        <PasswordField
          {...register('password')}
          label={t('pages.login.password')}
        />

        <Button type="submit" variant="submit" size="md" disabled={loading}>
          {t('pages.login.login')}
        </Button>
      </form>
    </div>
  )
}
