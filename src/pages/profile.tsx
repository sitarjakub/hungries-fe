import { ProfilePicture } from '@/components/ui/profile-picture.tsx'
import { SkeletonProfile } from '@/components/ui/skeletons/skeleton-profile.tsx'
import { PostList } from '@/components/ui/post/post-list.tsx'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { IUserBrief } from '@/services/users/users.interface.ts'
import { UserService } from '@/services/users/users.service.ts'
import { toast } from '@/components/ui/use-toast.ts'
import { useAppSelector } from '@/redux/store.ts'
import { useTranslation } from 'react-i18next'

export const Profile = () => {
  const { userId } = useParams()
  const currentUser = useAppSelector((state) => state.user)
  const [user, setUser] = useState<IUserBrief | undefined>()
  const navigate = useNavigate()
  const { t } = useTranslation()

  useEffect(() => {
    if (currentUser._id === userId) return navigate('/profile')

    userId !== undefined &&
      UserService.getUserBrief(userId)
        .then((res) => {
          setUser(res)
        })
        .catch(() => {
          toast({
            description: t('pages.userProfile.messages.userNotFound'),
            variant: 'error',
          })
          navigate('/')
        })
  }, [t, currentUser._id, userId, navigate])

  return userId === undefined ? (
    <Navigate to={'/'} />
  ) : (
    <div className="flex flex-col h-full justify-center w-2/3 mx-auto py-[100px]">
      {user !== undefined ? (
        <div className="flex items-center gap-3 mb-10">
          <ProfilePicture userId={user._id} size="large" />

          <div>
            <p className="text-xl">{user.displayName}</p>
          </div>
        </div>
      ) : (
        <SkeletonProfile />
      )}

      <PostList author={userId} />
    </div>
  )
}
