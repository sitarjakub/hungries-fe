import { IPost } from '@/services/posts/posts.interface'
import { getDownloadURL, ref } from 'firebase/storage'
import { useEffect, useState } from 'react'
import { storage } from '@/services/firebase'
import { Skeleton } from '@/components/ui/skeleton'
import { PostActions } from '@/components/ui/post/PostActions'

export const Post = ({
    post,
    openPost,
}: {
    post: IPost
    openPost: () => void
}) => {
    const [image, setImage] = useState<string | undefined>()

    const openComments = () => {
        // dispatch(
        //     openPost({
        //         post: post,
        //         openComments: true,
        //     })
        // )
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
                                key={`${post.id}-${ingre}`}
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
