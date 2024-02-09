import { IPost } from '@/services/posts/posts.interface.ts'
import { Skeleton } from '@/components/ui/skeleton.tsx'
import { PostActions } from '@/components/post/post-actions.tsx'
import { PostService } from '@/services/posts/post.service.ts'

export const Post = ({
  post,
  openPost,
  fetchPosts,
  setFocusedComments,
}: {
  post: IPost
  openPost: () => void
  fetchPosts: () => void
  setFocusedComments: () => void
}) => {
  return (
    <div className="flex flex-col-reverse md:flex-row w-full gap-3 min-h-[300px] shadow-xl rounded-lg border-text-primary border-2 bg-background-secondary">
      <div className="flex flex-col md:w-3/5 min-h-[150px] p-5 relative">
        <div className="md:mx-auto md:w-10/12 h-full md:mt-5 mb-12">
          <h4 className={'text-2xl text-text-secondary'}>{post.name}</h4>

          {post.ingredients.length > 0 && (
            <ul className={'list-disc list-inside mt-3'}>
              {post.ingredients.map((ingredient) => (
                <li key={`${post._id}-${ingredient}`}>{ingredient}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="absolute left-5 bottom-4">
          <PostActions
            post={post}
            commentsAction={setFocusedComments}
            fetchPosts={fetchPosts}
          />
        </div>
      </div>

      {post.picture !== undefined ? (
        <div
          className="md:w-2/5 md:h-full h-64 bg-cover bg-center rounded-t-md md:rounded-tl-none md:rounded-r-md cursor-pointer"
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
    </div>
  )
}
