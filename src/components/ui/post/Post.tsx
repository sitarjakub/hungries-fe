import { IPost } from '@/services/posts/posts.interface'
import { Skeleton } from '@/components/ui/skeleton'
import { PostActions } from '@/components/ui/post/PostActions'
import { PostService } from '@/services/posts/post.service.ts'

export const Post = ({
    post,
    openPost,
    fetchPosts,
}: {
    post: IPost
    openPost: () => void
    fetchPosts: () => void
}) => {
    const openComments = () => {
        // dispatch(
        //     openPost({
        //         post: post,
        //         openComments: true,
        //     })
        // )
    }

    return (
        <div className="flex w-full gap-3 min-h-[200px] shadow-xl rounded-md">
            {post.picture !== undefined ? (
                <div
                    className="w-2/5 bg-cover bg-center rounded-l-md"
                    style={{
                        backgroundImage: `url(${PostService.getPostPicture(
                            post._id
                        )})`,
                    }}
                    onClick={openPost}
                ></div>
            ) : (
                <Skeleton
                    className="w-2/5 h-full rounded-md"
                    onClick={openPost}
                />
            )}

            <div className="w-3/5 relative">
                <PostActions
                    post={post}
                    commentsAction={openComments}
                    containerClass="absolute top-3 right-3 flex-row-reverse"
                    fetchPosts={fetchPosts}
                />

                <div className="h-full flex flex-col gap-3 justify-center">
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
                <div className="flex absolute bottom-3 right-3 gap-2">
                    {post.ingredients.map((ingre, i) => {
                        return i < 5 ? (
                            <p
                                key={`${post._id}-${ingre}`}
                                className="text-xs text-text-secondary"
                            >
                                {ingre}
                            </p>
                        ) : null
                    })}

                    {post.ingredients.length >= 5 && (
                        <p className="text-xs text-text-secondary">...</p>
                    )}
                </div>
            </div>
        </div>
    )
}
