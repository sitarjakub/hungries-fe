import { ProfilePicture } from '@/components/ui/profile-picture.tsx'
import { SkeletonProfile } from '@/components/ui/skeletons/skeleton-profile.tsx'
import { PostList } from '@/components/post/post-list.tsx'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { IUserBrief } from '@/services/users/users.interface.ts'
import { UserService } from '@/services/users/users.service.ts'
import { toast } from '@/components/ui/use-toast.ts'
import { useAppSelector } from '@/redux/store.ts'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button/button.tsx'
import { cx } from 'class-variance-authority'

export const Profile = () => {
  const { userId } = useParams()
  const currentUser = useAppSelector((state) => state.user)
  const [user, setUser] = useState<IUserBrief | undefined>()
  const navigate = useNavigate()
  const [following, setFollowing] = useState<boolean>(false)
  const { t } = useTranslation()

  const handleFollow = () => {
    userId !== undefined &&
      UserService.followUser(userId)
        .then((res) => {
          setFollowing(res.following.includes(userId))
        })
        .catch((err) => {
          toast({
            description: err.message ?? t('common.errors.server'),
            variant: 'error',
          })
        })
  }

  useEffect(() => {
    if (currentUser._id === userId) return navigate('/profile')

    userId !== undefined &&
      UserService.getUserBrief(userId)
        .then((res) => {
          setUser(res)
          currentUser._id !== undefined &&
            setFollowing(res.followers.includes(currentUser._id))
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
    <div className="flex flex-col h-full justify-center px-8 sm:w-2/3 sm:px-0 mx-auto py-[100px]">
      {user !== undefined ? (
        <div className="flex items-center gap-16 mb-10">
          <ProfilePicture userId={user._id} size="large" />

          <div>
            <p className="text-xl mb-4">{user.displayName}</p>
            <div className="flex items-center gap-8 mb-4">
              <p className="text-sm">
                <b>{user.postsCount}</b> {t('pages.userProfile.posts')}
              </p>
              <p className="text-sm">
                <b>{user.followers.length}</b>{' '}
                {t('pages.userProfile.followers')}
              </p>
              <p className="text-sm">
                <b>{user.following.length}</b>{' '}
                {t('pages.userProfile.followingCount')}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="primary"
                onClick={handleFollow}
                className={cx(
                  'px-8 py-2',
                  !following && 'bg-blue-700 text-white hover:bg-blue-500'
                )}
              >
                {following
                  ? t('pages.userProfile.following')
                  : t('pages.userProfile.follow')}
              </Button>
              {/*<Button variant="primary" className={'px-8 py-2'}>*/}
              {/*  {t('pages.userProfile.message')}*/}
              {/*</Button>*/}
            </div>
          </div>
        </div>
      ) : (
        <SkeletonProfile />
      )}

      <PostList author={userId} />
    </div>
  )
}
