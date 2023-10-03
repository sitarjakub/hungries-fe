import { IPost } from '@/services/posts/posts.interface'
import { getDownloadURL, ref } from 'firebase/storage'
import { useEffect, useState } from 'react'
import { storage } from '@/services/firebase'
import { Skeleton } from '@/components/ui/skeleton'
import { PostActions } from '@/components/ui/post/PostActions'
import { useAppDispatch } from '@/redux/store'
import { openPost } from '@/redux/openedPost/openedPostSlice'

export const Post = ({
    post,
    updatePosts,
}: {
    post: IPost
    updatePosts: () => void
}) => {
    const dispatch = useAppDispatch()
    const [image, setImage] = useState<string | undefined>()

    const openPostDetail = () => {
        dispatch(
            openPost({
                post: post,
                openComments: false,
                updatePosts: updatePosts,
            })
        )
    }

    const openComments = () => {
        dispatch(
            openPost({
                post: post,
                openComments: true,
            })
        )
    }

    useEffect(() => {
        if (post.image) {
            getDownloadURL(ref(storage, post.image)).then((imageUrl) => {
                setImage(imageUrl)
            })
        }
    }, [post.image])

    return (
        <div className="flex w-full gap-3 min-h-[200px] shadow-xl rounded-md">
            {image !== undefined ? (
                <div
                    className="w-2/5 bg-cover bg-center rounded-l-md"
                    style={{
                        backgroundImage: `url(${image})`,
                    }}
                    onClick={openPostDetail}
                ></div>
            ) : (
                <Skeleton
                    className="w-2/5 h-full rounded-md"
                    onClick={openPostDetail}
                />
            )}

            <div className="w-3/5 relative">
                <PostActions
                    post={post}
                    commentsAction={openComments}
                    containerClass="absolute top-3 right-3 flex-row-reverse"
                    updatePosts={updatePosts}
                />

                <div className="h-full flex flex-col gap-3 justify-center">
                    <h4>{post.name}</h4>
                    <p className="block max-h-14 overflow-y-hidden text-sm">
                        {post.description}
                    </p>
                </div>
                <div className="flex absolute bottom-3 right-3 gap-2">
                    {post.ingredients.map((ingre) => {
                        return (
                            <p
                                key={`${post.id}-${ingre}`}
                                className="text-xs text-text-secondary"
                            >
                                {ingre}
                            </p>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
