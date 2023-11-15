import { IUserBrief } from '@/services/users/users.interface.ts'
import { UserService } from '@/services/users/users.service.ts'
import { Avatar } from '@/components/ui/avatar.tsx'
import { BadgeCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cx } from 'class-variance-authority'

export const ProfilePicture = ({
  userId,
  size,
}: {
  userId?: string
  size?: 'small' | 'large'
}) => {
  const [user, setUser] = useState<IUserBrief | undefined>(undefined)

  useEffect(() => {
    userId &&
      UserService.getUserBrief(userId).then((res) => {
        setUser(res)
      })
  }, [userId])

  return (
    <div className={cx('relative', size === 'large' ? 'h-16 w-16' : 'h-8 w-8')}>
      <Avatar
        className="h-full w-full"
        style={{
          backgroundImage: `url(${
            user && user.profilePic !== undefined
              ? UserService.getProfilePic(user._id)
              : '/src/assets/avatar.svg'
          })`,
        }}
      />
      {user && user.verified && (
        <BadgeCheck
          size={size === 'large' ? '1.5rem' : '0.75rem'}
          className="absolute bottom-0 right-0 fill-blue-700 stroke-white"
        />
      )}
    </div>
  )
}
