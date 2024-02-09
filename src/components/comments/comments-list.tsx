import { IComment } from '@/services/posts/posts.interface.ts'
import { Comment } from '@/components/comments/comment.tsx'
import { useTranslation } from 'react-i18next'

export const CommentsList = ({ comments }: { comments: IComment[] }) => {
  const { t } = useTranslation()

  return (
    <div className="flex flex-col gap-y-3">
      {comments.length > 0 ? (
        comments.map((comment) => (
          <Comment key={comment._id} comment={comment} />
        ))
      ) : (
        <p className="text-gray-300 text-center">
          {t('components.commentsList.noComments')}
        </p>
      )}
    </div>
  )
}
