import { useState } from 'react'
import { useAppDispatch } from '@/redux/store'
import { useNavigate } from 'react-router-dom'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button/button'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/use-toast'
import { useTranslation } from 'react-i18next'
import { UserService } from '@/services/users/users.service'
import { CookieService } from '@/services/cookies/cookies.service'
import { setCurrentUser } from '@/redux/user/user-slice.ts'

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
      <h1 className="font-serif text-center text-4xl mb-10">
        {t('pages.login.login')}
      </h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Label>{t('pages.login.email')}</Label>
        <Input
          {...register('email')}
          placeholder={`${t('pages.login.yourEmail')}...`}
          className="mb-4"
        />
        <Label>{t('pages.login.password')}</Label>
        <div className="flex flex-col lg:flex-row items-center gap-3">
          <Input
            {...register('password')}
            type="password"
            placeholder={`${t('pages.login.yourPassword')}...`}
            className={'mb-4 lg:mb-0'}
          />
          <Button
            type="submit"
            variant="submit"
            className="w-full lg:w-auto px-10 min-w-fit"
            disabled={loading}
          >
            {t('pages.login.login')}
          </Button>
        </div>
      </form>
    </div>
  )
}
