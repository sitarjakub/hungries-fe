import { IComment } from '@/services/posts/posts.interface'
import { Avatar } from '@/components/ui/avatar'
import { UserService } from '@/services/users/users.service.ts'
import { useEffect, useState } from 'react'
import { IUserBrief } from '@/services/users/users.interface.ts'
import { Button } from '@/components/ui/button/button.tsx'
import { Heart } from 'lucide-react'
import { useAppSelector } from '@/redux/store.ts'
import { PostService } from '@/services/posts/post.service.ts'
import { toast } from '@/components/ui/use-toast.ts'
import { useTranslation } from 'react-i18next'
import { cx } from 'class-variance-authority'

export const Comment = ({ comment }: { comment: IComment }) => {
  const currentUser = useAppSelector((state) => state.user)
  const [author, setAuthor] = useState<IUserBrief>()
  const [liked, setLiked] = useState<boolean>(
    currentUser._id !== undefined && comment.likes.includes(currentUser._id)
  )
  const { t } = useTranslation()

  const handleLike = () => {
    setLiked((prev) => !prev)

    PostService.likeComment(comment._id)
      .then((res) => {
        setLiked(
          currentUser._id !== undefined && res.likes.includes(currentUser._id)
        )
      })
      .catch((err) => {
        toast({
          title: err.title,
          description:
            err.message ?? t('components.commentsList.commentLikeFailed'),
        })
      })
  }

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
      <div className="relative comment flex-grow bg-gray-100 rounded-md p-2">
        <div className="flex items-center justify-between pb-1">
          <p className="text-sm text-gray-500">
            {author?.displayName ?? '...'}
          </p>
          <p className="text-sm text-gray-500 italic">
            {new Date(comment.createdAt).toLocaleString()}
          </p>
        </div>
        <p className="text-sm flex-grow">{comment.content}</p>

        <Button
          className={cx(
            'like absolute right-2 bottom-[-0.5rem] p-1.5 bg-gray-100 transition-opacity duration-300',
            !liked && 'opacity-0'
          )}
          size="icon"
          onClick={handleLike}
        >
          <Heart
            size={'1rem'}
            className={
              liked ? 'fill-red-400 stroke-red-400' : 'stroke-gray-400'
            }
          />
        </Button>
      </div>
    </div>
  )
}
