import { IPost } from '@/services/posts/posts.interface'
import { Skeleton } from '@/components/ui/skeleton'
import { PostActions } from '@/components/ui/post/post-actions.tsx'
import { PostService } from '@/services/posts/post.service.ts'
import { useEffect, useState } from 'react'
import { ITag } from '@/services/tags/tags.interface.ts'
import { toast } from '@/components/ui/use-toast.ts'
import { Tag } from '@/components/ui/tag.tsx'

export const Post = ({
  post,
  openPost,
  openEditPost,
  fetchPosts,
  setFocusedComments,
}: {
  post: IPost
  openPost: () => void
  openEditPost: () => void
  fetchPosts: () => void
  setFocusedComments: () => void
}) => {
  const [tags, setTags] = useState<ITag[]>([])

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
  }, [post._id])

  return (
    <div className="flex flex-col md:flex-row w-full gap-3 min-h-[200px] shadow-xl rounded-md">
      {post.picture !== undefined ? (
        <div
          className="md:w-2/5 md:h-full h-64 bg-cover bg-center rounded-t-md md:rounded-l-md cursor-pointer"
          style={{
            backgroundImage: `url(${PostService.getPostPicture(post._id)})`,
          }}
          onClick={openPost}
        ></div>
      ) : (
        <Skeleton
          className="md:w-2/5 md:h-full h-64 rounded-md cursor-pointer"
          onClick={openPost}
        />
      )}
      <div className="flex flex-col md:w-3/5 min-h-[150px] px-3 relative">
        <div className="flex gap-2 ml-auto">
          {post.ingredients.map((ingredient, i) => {
            return i < 5 ? (
              <p
                key={`${post._id}-${ingredient}`}
                className="text-xs text-text-secondary"
              >
                {ingredient}
              </p>
            ) : null
          })}

          {post.ingredients.length >= 5 && (
            <p className="text-xs text-text-secondary">...</p>
          )}
        </div>

        <div className="flex flex-col gap-3 justify-center">
          <h4>{post.name}</h4>
          {post.description && (
            <p
              className="block max-h-14 overflow-y-hidden text-sm"
              dangerouslySetInnerHTML={{
                __html: post.description,
              }}
            ></p>
          )}
        </div>

        <div className="mt-auto mb-6 md:mb-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            {tags.map((tag, index) => {
              return index < 3 ? <Tag key={tag._id} tag={tag} /> : undefined
            })}
          </div>

          <PostActions
            post={post}
            openEditPost={openEditPost}
            commentsAction={setFocusedComments}
            containerClass="flex-row-reverse"
            fetchPosts={fetchPosts}
          />
        </div>
      </div>
    </div>
  )
}
