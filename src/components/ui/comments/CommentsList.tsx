import { IComment } from '@/services/posts/posts.interface'
import { Comment } from '@/components/ui/comments/Comment'

export const CommentsList = ({ comments }: { comments: IComment[] }) => {
    return (
        <div className="flex flex-col gap-y-3">
            {comments.length > 0 ? (
                comments.map((comment) => (
                    <Comment key={comment.id} comment={comment} />
                ))
            ) : (
                <p className="text-gray-300 text-center">No comments found</p>
            )}
        </div>
    )
}
