import { ChangeEvent, useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { toast } from '@/components/ui/use-toast'
import { Button } from '@/components/ui/button/button'
import { useAppDispatch, useAppSelector } from '@/redux/store'
import { PostList } from '@/components/ui/post/post-list.tsx'
import { useTranslation } from 'react-i18next'
import { UserService } from '@/services/users/users.service'
import { setCurrentUser } from '@/redux/user/user-slice.ts'
import { ProfilePicture } from '@/components/ui/profile-picture.tsx'
import { IUser } from '@/services/users/users.interface.ts'

export const MyProfile = () => {
  const currentUser = useAppSelector((state) => state.user)
  const [userData, setUserData] = useState<IUser | undefined>()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { t } = useTranslation()

  const uploadProfilePic = (e: ChangeEvent<HTMLInputElement>) => {
    if (currentUser._id === undefined)
      return toast({
        title: t('common.errors.unauthorized'),
        description: t('common.notLogged'),
        variant: 'error',
      })

    if (e.target.files?.length === 1) {
      UserService.postProfilePic(e.target.files[0])
        .then((res) => {
          dispatch(setCurrentUser(res))
          toast({
            title: t('pages.myProfile.messages.profilePicUploaded'),
            description: t('pages.myProfile.messages.refreshRequired'),
            variant: 'success',
          })
        })
        .catch((err) => {
          toast({
            title: err.message ?? t('common.errors.server'),
            variant: 'error',
          })
        })
    }
  }

  useEffect(() => {
    UserService.whoAmI()
      .then((res) => {
        setUserData(res)
      })
      .catch((err) => {
        toast({
          title: err.error ?? t('common.errors.unauthorized'),
          description: err.message ?? t('common.notLogged'),
          variant: 'error',
        })
      })
  }, [t, currentUser._id, navigate])

  return currentUser._id === undefined ? (
    <Navigate to={'/'} />
  ) : (
    <div className="flex flex-col h-full justify-center px-8 sm:w-2/3 sm:px-0 mx-auto py-[100px]">
      {userData === undefined ? (
        <p>Loading...</p>
      ) : (
        <div className="flex items-center gap-8 mb-10">
          <div>
            <input
              id="uploadProfilePicInput"
              type="file"
              style={{ display: 'none' }}
              onChange={(e) => uploadProfilePic(e)}
              multiple={false}
            />
            <Button
              size={'icon'}
              onClick={() => {
                document.getElementById('uploadProfilePicInput')?.click()
              }}
            >
              <ProfilePicture userId={currentUser._id} size="large" />
            </Button>
          </div>

          <div>
            <p className="text-xl mb-4">{userData.displayName}</p>
            <div className="flex items-center gap-8 mb-4">
              <p className="text-sm">
                <b>{userData.posts.length}</b> {t('pages.userProfile.posts')}
              </p>
              <p className="text-sm">
                <b>{userData.followers.length}</b>{' '}
                {t('pages.userProfile.followers')}
              </p>
              <p className="text-sm">
                <b>{userData.following.length}</b>{' '}
                {t('pages.userProfile.followingCount')}
              </p>
            </div>
          </div>
        </div>
      )}

      <PostList author={currentUser._id} />
    </div>
  )
}
