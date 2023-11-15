import { DialogContent } from '@/components/ui/dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react'
import { IComment, IPost } from '@/services/posts/posts.interface'
import { PostActions } from '@/components/ui/post/post-actions.tsx'
import { NewComment } from '@/components/ui/comments/new-comment.tsx'
import { CommentsList } from '@/components/ui/comments/comments-list.tsx'
import { useTranslation } from 'react-i18next'
import { PostService } from '@/services/posts/post.service.ts'

export const PostDetail = ({
  post,
  fetchPosts,
  focusedComments,
  setFocusedComments,
}: {
  post: IPost
  fetchPosts: () => void
  focusedComments: boolean
  setFocusedComments: Dispatch<SetStateAction<boolean>>
}) => {
  const commentsRef = useRef<HTMLDivElement>(null)
  const newCommentRef = useRef<HTMLInputElement>(null)

  const { t } = useTranslation()
  const [comments, setComments] = useState<IComment[]>([])

  const handleAddComment = (comment: IComment) => {
    setComments((prev) => [...prev, comment])
  }

  useEffect(() => {
    PostService.getPostComments(post._id).then((res) => {
      setComments(res)
    })
  }, [post._id])

  useEffect(() => {
    if (focusedComments) {
      commentsRef.current?.scrollIntoView({ behavior: 'smooth' })
      newCommentRef.current?.focus()
    }
  }, [focusedComments])

  return (
    <DialogContent className="w-2/3 h-[80vh] bg-transparent rounded-lg">
      {post !== undefined ? (
        <div className="flex max-h-[80vh]">
          {post.picture !== undefined ? (
            <div
              className="w-2/5 h-full bg-cover bg-center rounded-l-lg"
              style={{
                backgroundImage: `url(${PostService.getPostPicture(post._id)})`,
              }}
            ></div>
          ) : (
            <Skeleton className="w-2/5 h-full rounded-md" />
          )}
          <div className="w-3/5 px-5 min-h-full bg-white overflow-y-auto no-scrollbar">
            <div className="relative flex flex-col justify-center min-h-[80vh] py-16">
              <h4>{post.name}</h4>
              {post.ingredients.length > 0 && (
                <>
                  <p className="mt-3">
                    {t('components.postDetail.ingredients')}:
                  </p>
                  <ul className="mb-3">
                    {post.ingredients.map((ingredient) => {
                      return <li key={ingredient}>{ingredient}</li>
                    })}
                  </ul>
                </>
              )}
              {post.description && (
                <p
                  dangerouslySetInnerHTML={{
                    __html: post.description,
                  }}
                ></p>
              )}
              <PostActions
                post={post}
                commentsAction={() => setFocusedComments(true)}
                containerClass="absolute bottom-5 left-0"
                fetchPosts={fetchPosts}
              />
            </div>
            <div ref={commentsRef} className="pb-10">
              <NewComment
                ref={newCommentRef}
                postId={post._id}
                onSubmit={handleAddComment}
              />
              <p className="my-3">{t('components.postDetail.comments')}</p>
              <CommentsList comments={comments} />
            </div>
          </div>
        </div>
      ) : (
        <Skeleton className="h-full w-full" />
      )}
    </DialogContent>
  )
}
