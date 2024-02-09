import { IComment } from '@/services/posts/posts.interface.ts'
import { UserService } from '@/services/users/users.service.ts'
import { useEffect, useState } from 'react'
import { IUserBrief } from '@/services/users/users.interface.ts'
import { Button } from '@/components/ui/button/button.tsx'
import { Heart, Trash2 } from 'lucide-react'
import { useAppSelector } from '@/redux/store.ts'
import { PostService } from '@/services/posts/post.service.ts'
import { toast } from '@/components/ui/use-toast.ts'
import { useTranslation } from 'react-i18next'
import { cx } from 'class-variance-authority'
import { ProfilePicture } from '@/components/ui/profile-picture.tsx'
import { formatDate } from '@/services/format/format-date.ts'

export const Comment = ({ comment }: { comment: IComment }) => {
  const currentUser = useAppSelector((state) => state.user)
  const [author, setAuthor] = useState<IUserBrief>()
  const [liked, setLiked] = useState<boolean>(
    currentUser._id !== undefined && comment.likes.includes(currentUser._id)
  )
  const [deleted, setDeleted] = useState<boolean>(false)
  const { t } = useTranslation()

  const handleLike = () => {
    if (currentUser._id === undefined) {
      return toast({
        title: t('common.errors.unauthorized'),
        description: t('common.notLogged'),
        variant: 'error',
      })
    }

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
          variant: 'error',
        })
      })
  }

  const handleDelete = () => {
    PostService.deleteComment(comment._id)
      .then(() => {
        setDeleted(true)
      })
      .catch((err) => {
        toast({
          title: err.title,
          description:
            err.message ?? t('components.commentsList.commentDeleteFailed'),
        })
      })
  }

  useEffect(() => {
    UserService.getUserBrief(comment.author).then((res) => {
      setAuthor(res)
    })
  }, [comment.author])

  return deleted ? undefined : (
    <div className="flex items-start gap-3 w-full">
      <ProfilePicture
        userId={comment.author}
        isLink={true}
        className={'mt-2'}
        containerClassName={'hidden md:flex'}
      />

      <div className="relative comment flex-grow bg-white rounded-xl py-3 px-4">
        <div className="flex items-center justify-between pb-1">
          <p className="text-sm text-gray-500">
            {author?.displayName ?? '...'}
          </p>
          <p className="text-xs text-gray-500 italic">
            {formatDate(comment.createdAt)}
          </p>
        </div>
        <p className="text-sm flex-grow">{comment.content}</p>

        <div
          className={cx(
            'commentActions flex gap-2 absolute right-2 bottom-[-0.5rem] p-1.5 rounded-full bg-white transition-opacity duration-300',
            !liked && 'opacity-0'
          )}
        >
          {currentUser._id !== undefined &&
            currentUser._id === comment.author && (
              <Button size="icon" onClick={handleDelete}>
                <Trash2 size={'1rem'} className="stroke-gray-400" />
              </Button>
            )}
          <Button size="icon" onClick={handleLike}>
            <Heart
              size={'1rem'}
              className={
                liked ? 'fill-red-400 stroke-red-400' : 'stroke-gray-400'
              }
            />
          </Button>
        </div>
      </div>
    </div>
  )
}
