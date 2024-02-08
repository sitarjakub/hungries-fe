import { IUserBrief } from '@/services/users/users.interface.ts'
import { UserService } from '@/services/users/users.service.ts'
import { Avatar } from '@/components/ui/avatar.tsx'
import { BadgeCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cx } from 'class-variance-authority'
import { useNavigate } from 'react-router-dom'
import defaultAvatar from '@/assets/avatar.svg'
import { cn } from '@/lib/utils.ts'

export const ProfilePicture = ({
  userId,
  userData,
  size,
  isLink,
  withDisplayName,
  className,
  containerClassName,
}: {
  userId?: string
  userData?: IUserBrief
  size?: 'small' | 'large'
  isLink?: boolean
  withDisplayName?: boolean
  className?: string
  containerClassName?: string
}) => {
  const [user, setUser] = useState<IUserBrief | undefined>(undefined)
  const navigate = useNavigate()

  useEffect(() => {
    if (userData !== undefined) {
      setUser(userData)
      return
    }
    if (userId !== undefined) {
      UserService.getUserBrief(userId).then((res) => {
        setUser(res)
      })
    }
  }, [userId, userData])

  return (
    <div className={cn('flex items-center gap-4', containerClassName)}>
      <div
        className={cx(
          'relative',
          size === 'large' ? 'h-24 w-24 sm:h-32 sm:w-32' : 'h-8 w-8',
          className
        )}
        onClick={() => {
          isLink && user?._id !== undefined && navigate(`/profile/${user._id}`)
        }}
      >
        <Avatar
          className={cx('h-full w-full', isLink && 'cursor-pointer')}
          style={{
            backgroundImage: `url(${
              user && user.profilePic !== undefined
                ? UserService.getProfilePic(user._id)
                : defaultAvatar
            })`,
          }}
        />
        {user && user.verified && (
          <BadgeCheck
            size={size === 'large' ? '2rem' : '0.75rem'}
            className="absolute bottom-0 right-0 fill-blue-700 stroke-white"
          />
        )}
      </div>
      {withDisplayName && user !== undefined && (
        <span
          className={cn(
            'text-sm font-medium text-gray-700',
            isLink && 'cursor-pointer hover:text-gray-500 transition-colors'
          )}
          onClick={() => {
            isLink && navigate(`/profile/${user._id}`)
          }}
        >
          {user.displayName}
        </span>
      )}
    </div>
  )
}
