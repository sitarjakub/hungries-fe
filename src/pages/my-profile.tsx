import { ChangeEvent, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from '@/components/ui/use-toast'
import { SkeletonProfile } from '@/components/ui/skeletons/skeleton-profile.tsx'
import { Button } from '@/components/ui/button/button'
import { useAppDispatch, useAppSelector } from '@/redux/store'
import { PostList } from '@/components/ui/post/post-list.tsx'
import { useTranslation } from 'react-i18next'
import { UserService } from '@/services/users/users.service'
import { setCurrentUser } from '@/redux/user/user-slice.ts'
import { ProfilePicture } from '@/components/ui/profile-picture.tsx'

export const MyProfile = () => {
  const currentUser = useAppSelector((state) => state.user)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { t } = useTranslation()

  const uploadProfilePic = (e: ChangeEvent<HTMLInputElement>) => {
    if (!currentUser._id)
      return toast({
        title: t('common.notLogged'),
        variant: 'destructive',
      })
    if (e.target.files?.length === 1) {
      UserService.postProfilePic(e.target.files[0])
        .then((res) => {
          dispatch(setCurrentUser(res))
          toast({ title: 'Profile picture saved' })
        })
        .catch((err) => {
          toast({ title: err.message ?? t('common.serverError') })
        })
    }
  }

  useEffect(() => {
    UserService.whoAmI()
  }, [currentUser._id, navigate])

  return (
    <div className="flex flex-col h-full justify-center w-2/3 mx-auto py-[100px]">
      {currentUser._id !== undefined ? (
        <div className="flex items-center gap-3 mb-10">
          <div>
            <input
              id="uploadProfilePicInput"
              type="file"
              style={{ display: 'none' }}
              onChange={(e) => uploadProfilePic(e)}
              multiple={false}
            />
            <Button
              variant={'ghost'}
              onClick={() => {
                document.getElementById('uploadProfilePicInput')?.click()
              }}
            >
              <ProfilePicture userId={currentUser._id} size="large" />
            </Button>
          </div>

          <div>
            <p className="text-xl">{currentUser.displayName}</p>
          </div>
        </div>
      ) : (
        <SkeletonProfile />
      )}

      <PostList author={currentUser._id} />
    </div>
  )
}
