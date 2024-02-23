import { DialogContent } from '@/components/ui/dialog.tsx'
import { Skeleton } from '@/components/ui/skeleton.tsx'
import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react'
import { IComment, IPost } from '@/services/posts/posts.interface.ts'
import { PostActions } from '@/components/post/post-actions.tsx'
import { NewComment } from '@/components/comments/new-comment.tsx'
import { CommentsList } from '@/components/comments/comments-list.tsx'
import { useTranslation } from 'react-i18next'
import { PostService } from '@/services/posts/post.service.ts'
import { toast } from '@/components/ui/use-toast.ts'
import { ITag } from '@/services/tags/tags.interface.ts'
import { cn } from '@/lib/utils.ts'
import { Image, X } from 'lucide-react'
import { useOpenedPostUrl } from '@/hooks/use-opened-post-url.ts'
import { ProfilePicture } from '@/components/ui/profile-picture.tsx'
import { Button } from '@/components/ui/button/button.tsx'
import { Tag } from '@/components/ui/tag.tsx'
import { IUserBrief } from '@/services/users/users.interface.ts'
import { UserService } from '@/services/users/users.service.ts'
import { formatDate } from '@/services/format/format-date.ts'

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
  const containerRef = useRef<HTMLDivElement>(null)

  const [post, setPost] = useState<IPost>()
  const [author, setAuthor] = useState<IUserBrief>()

  const [tags, setTags] = useState<ITag[]>([])

  const commentsRef = useRef<HTMLDivElement>(null)
  const newCommentRef = useRef<HTMLInputElement>(null)
  const [comments, setComments] = useState<IComment[]>([])

  const [commentsPage, setCommentsPage] = useState(0)
  const [commentsLastPage, setCommentsLastPage] = useState(1)
  const [commentsLoading, setCommentsLoading] = useState(false)

  const handleAddComment = (comment: IComment) => {
    setComments((prev) => [...prev, comment])
  }

  const fetchComments = (page: number = 1) => {
    if (post === undefined) return

    setCommentsLoading(true)
    PostService.getPostComments(post._id, page, 5)
      .then((res) => {
        setComments((prev) =>
          page === 1 ? res.comments : [...prev, ...res.comments]
        )
        setCommentsPage(res.page)
        setCommentsLastPage(res.totalPage)
      })
      .catch((err) => {
        toast({
          title: err.title,
          description: err.message,
          variant: 'error',
        })
      })
      .finally(() => setCommentsLoading(false))
  }

  const handleScroll = () => {
    console.log({
      undefinedPost: post !== undefined,
      commentsLoading: !commentsLoading,
      lastPage: commentsLastPage > commentsPage,
      containerNull: containerRef.current !== null,
      atBottom:
        containerRef.current !== null &&
        containerRef.current.clientHeight - containerRef.current.scrollTop <=
          containerRef.current.clientHeight + 50,
    })

    if (
      post !== undefined &&
      !commentsLoading &&
      commentsLastPage > commentsPage &&
      containerRef.current !== null &&
      containerRef.current.clientHeight - containerRef.current.scrollTop <=
        containerRef.current.clientHeight + 50
    )
      fetchComments(commentsPage + 1)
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

        UserService.getUserBrief(res.author)
          .then((res) => {
            setAuthor(res)
          })
          .catch((err) => {
            toast({
              title: err.title,
              description: err.description,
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

  useEffect(() => {
    handleScroll()

    const currentContainer = containerRef.current
    if (currentContainer !== null)
      currentContainer.addEventListener('scroll', handleScroll)

    return () => {
      if (currentContainer !== null)
        currentContainer.removeEventListener('scroll', handleScroll)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [commentsPage, commentsLoading, post])

  return (
    <DialogContent className="w-11/12 h-[80vh] bg-background-secondary/[.85] border-2 border-text-primary rounded-lg lg:w-2/3 noCloseButton overflow-y-auto no-scrollbar">
      <Button
        size={'icon'}
        className={'absolute top-2 right-2 z-10 lg:hidden p-1 bg-black/20'}
        onClick={removeOpenedPostURL}
      >
        <X className={'stroke-white'} />
      </Button>
      {post !== undefined ? (
        <div className="flex flex-col lg:flex-row-reverse max-h-[80vh] overflow-y-auto lg:overflow-y-visible no-scrollbar">
          <div
            className={cn(
              'w-full lg:w-2/5 min-h-[200px] h-full bg-cover bg-center rounded-t-lg lg:rounded-t-none lg:rounded-r-lg brightness-75 lg:brightness-100',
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
          <div
            ref={containerRef}
            className="relative w-full lg:w-3/5 lg:min-h-full px-8 lg:overflow-y-auto no-scrollbar"
          >
            <div className="relative lg:min-h-full pt-4 pb-16">
              {author !== undefined && (
                <div className={'flex items-center gap-2'}>
                  <ProfilePicture userData={author} isLink={true} />
                  <div>
                    <p className={'text-xs'}>{author.displayName}</p>
                    <p className={'ml-2 text-xs italic text-text-secondary'}>
                      {formatDate(post.createdAt)}
                    </p>
                  </div>
                </div>
              )}

              <h4 className={'text-2xl text-text-secondary mt-6 md:mt-12'}>
                {post.name}
              </h4>

              {post.ingredients.length > 0 && (
                <ul className={'list-disc list-inside mt-3'}>
                  {post.ingredients.map((ingredient) => (
                    <li key={`${post._id}-${ingredient}`}>{ingredient}</li>
                  ))}
                </ul>
              )}

              {tags.length > 0 && (
                <div
                  className={
                    'flex gap-3 items-center my-5 w-full overflow-x-auto no-scrollbar'
                  }
                >
                  {tags.map((tag) => (
                    <Tag tag={tag} key={tag._id} />
                  ))}
                </div>
              )}

              {post.description && (
                <div
                  className={'html-container'}
                  dangerouslySetInnerHTML={{
                    __html: post.description,
                  }}
                ></div>
              )}

              <div className={'absolute bottom-4 left-0'}>
                <PostActions
                  post={post}
                  commentsAction={() => setFocusedComments(true)}
                  fetchPosts={fetchPosts}
                />
              </div>
            </div>

            <div ref={commentsRef} className="pb-10">
              <NewComment
                ref={newCommentRef}
                postId={post._id}
                onSubmit={handleAddComment}
              />
              {comments.length > 0 && (
                <>
                  <p className="my-3">{t('components.postDetail.comments')}</p>
                  <CommentsList comments={comments} />
                </>
              )}
            </div>
          </div>
        </div>
      ) : (
        <Skeleton className="h-full w-full" />
      )}
    </DialogContent>
  )
}
