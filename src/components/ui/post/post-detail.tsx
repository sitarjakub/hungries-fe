import { DialogContent } from '@/components/ui/dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react'
import { IComment, IPost } from '@/services/posts/posts.interface'
import { PostActions } from '@/components/ui/post/post-actions.tsx'
import { NewComment } from '@/components/ui/comments/new-comment.tsx'
import { CommentsList } from '@/components/ui/comments/comments-list.tsx'
import { useTranslation } from 'react-i18next'
import { PostService } from '@/services/posts/post.service.ts'
import { toast } from '@/components/ui/use-toast.ts'
import { ITag } from '@/services/tags/tags.interface.ts'
import { Tag } from '@/components/ui/tag.tsx'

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
  const { t } = useTranslation()

  const [tags, setTags] = useState<ITag[]>([])

  const commentsRef = useRef<HTMLDivElement>(null)
  const newCommentRef = useRef<HTMLInputElement>(null)
  const [comments, setComments] = useState<IComment[]>([])

  const handleAddComment = (comment: IComment) => {
    setComments((prev) => [...prev, comment])
  }

  useEffect(() => {
    PostService.getPostsTags(post._id)
      .then((res) => {
        setTags(res)
      })
      .catch((err) => {
        toast({
          title: err.title,
          description: err.message,
          variant: 'error',
        })
      })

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
    <DialogContent className="w-11/12 h-[80vh] bg-transparent rounded-lg lg:w-2/3 noCloseButton overflow-y-auto no-scrollbar">
      {post !== undefined ? (
        <div className="flex flex-col lg:flex-row max-h-[80vh]">
          {post.picture !== undefined ? (
            <div
              className="w-full lg:w-2/5 min-h-[200px] h-full bg-cover bg-center rounded-t-lg lg:rounded-l-lg"
              style={{
                backgroundImage: `url(${PostService.getPostPicture(post._id)})`,
              }}
            ></div>
          ) : (
            <Skeleton className="w-full lg:w-2/5 h-full rounded-md" />
          )}
          <div className="w-full lg:w-3/5 lg:min-h-full px-4 bg-white lg:overflow-y-auto no-scrollbar">
            <div className="relative flex flex-col justify-center lg:min-h-[80vh] pt-4 pb-16">
              <div className="flex justify-between items-center mb-16">
                <div className="flex items-center gap-2">
                  {tags.map((tag) => {
                    return <Tag key={tag._id} tag={tag} />
                  })}
                </div>

                <PostActions
                  post={post}
                  commentsAction={() => setFocusedComments(true)}
                  containerClass="ml-auto"
                  fetchPosts={fetchPosts}
                />
              </div>

              <h4 className="font-bold text-xl">{post.name}</h4>

              {post.ingredients.length > 0 && (
                <ul className="my-4">
                  {post.ingredients.map((ingredient) => {
                    return <li key={ingredient}>{ingredient}</li>
                  })}
                </ul>
              )}

              {post.description && (
                <div
                  className={'DraftEditor-editorContainer'}
                  dangerouslySetInnerHTML={{
                    __html: post.description,
                  }}
                ></div>
              )}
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
