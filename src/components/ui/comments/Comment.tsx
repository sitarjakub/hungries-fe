import { IComment } from '@/services/posts/posts.interface'
import { Avatar } from '@/components/ui/avatar'
import { UserService } from '@/services/users/users.service.ts'
import { useEffect, useState } from 'react'
import { IUserBrief } from '@/services/users/users.interface.ts'

export const Comment = ({ comment }: { comment: IComment }) => {
  const [author, setAuthor] = useState<IUserBrief>()

  useEffect(() => {
    UserService.getUserBrief(comment.author).then((res) => {
      setAuthor(res)
    })
  }, [comment.author])

  return (
    <div className="flex items-start gap-3 w-full">
      <Avatar
        className="h-9 w-9 cursor-pointer"
        style={{
          backgroundImage: `url(${
            author?.profilePic
              ? UserService.getProfilePic(comment.author)
              : '/src/assets/avatar.svg'
          })`,
        }}
      />
      <div className="flex-grow bg-gray-100 rounded-md p-2">
        <div className="flex items-center justify-between pb-1">
          <p className="text-sm text-gray-500">
            {author?.displayName ?? '...'}
          </p>
          <p className="text-sm text-gray-500 italic">
            {new Date(comment.createdAt).toLocaleString()}
          </p>
        </div>
        <p className="text-sm flex-grow">{comment.content}</p>
      </div>
    </div>
  )
}
