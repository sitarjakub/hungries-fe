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
import { cn } from '@/lib/utils.ts'
import { Image, X } from 'lucide-react'
import { useOpenedPostUrl } from '@/hooks/use-opened-post-url.ts'
import { ProfilePicture } from '@/components/ui/profile-picture.tsx'
import { Button } from '@/components/ui/button/button.tsx'

export const PostDetail = ({
  fetchPosts,
  focusedComments,
  setFocusedComments,
}: {
  fetchPosts: () => void
  focusedComments: boolean
  setFocusedComments: Dispatch<SetStateAction<boolean>>
}) => {
  const { t } = useTranslation()
  const { openedPostId, removeOpenedPostURL } = useOpenedPostUrl()

  const [post, setPost] = useState<IPost>()

  const [tags, setTags] = useState<ITag[]>([])

  const commentsRef = useRef<HTMLDivElement>(null)
  const newCommentRef = useRef<HTMLInputElement>(null)
  const [comments, setComments] = useState<IComment[]>([])

  const handleAddComment = (comment: IComment) => {
    setComments((prev) => [...prev, comment])
  }

  useEffect(() => {
    if (openedPostId === undefined) return
    PostService.getSinglePost(openedPostId)
      .then((res) => {
        setPost(res)

        PostService.getPostsTags(res._id)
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

        PostService.getPostComments(res._id)
          .then((res) => {
            setComments(res)
          })
          .catch((err) => {
            toast({
              title: err.title,
              description: err.message,
              variant: 'error',
            })
          })
      })
      .catch((err) => {
        toast({
          title: err.title,
          description: err.description,
          variant: 'error',
        })
        removeOpenedPostURL()
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openedPostId])

  useEffect(() => {
    if (focusedComments) {
      commentsRef.current?.scrollIntoView({ behavior: 'smooth' })
      newCommentRef.current?.focus()
    }
  }, [focusedComments])

  return (
    <DialogContent className="w-11/12 h-[80vh] bg-transparent rounded-lg lg:w-2/3 noCloseButton overflow-y-auto no-scrollbar">
      <Button
        size={'icon'}
        className={'absolute top-2 right-2 z-10 lg:hidden'}
        onClick={removeOpenedPostURL}
      >
        <X className={'stroke-white'} />
      </Button>
      {post !== undefined ? (
        <div className="flex flex-col lg:flex-row max-h-[80vh]">
          <div
            className={cn(
              'w-full lg:w-2/5 min-h-[200px] h-full bg-cover bg-center rounded-t-lg lg:rounded-l-lg brightness-75 lg:brightness-100',
              post.picture === undefined &&
                'bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center'
            )}
            style={{
              ...(post.picture !== undefined && {
                backgroundImage: `url(${PostService.getPostPicture(post._id)})`,
              }),
            }}
          >
            {post.picture === undefined && (
              <Image className={'stroke-gray-200 h-24 w-24'} />
            )}
          </div>
          <div className="w-full lg:w-3/5 lg:min-h-full px-4 bg-white lg:overflow-y-auto no-scrollbar">
            <div className="relative flex flex-col justify-center lg:min-h-[80vh] pt-4 pb-16">
              <div className="flex justify-between items-center mb-16">
                <ProfilePicture
                  userId={post.author}
                  isLink={true}
                  withDisplayName={true}
                />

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

              {tags.length > 0 && (
                <div className="flex items-center justify-end gap-4 mb-4">
                  {tags.map((tag) => {
                    return <Tag key={tag._id} tag={tag} />
                  })}
                </div>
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
