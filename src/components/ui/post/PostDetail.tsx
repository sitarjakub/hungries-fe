import { DialogContent } from '@/components/ui/dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { useEffect, useRef, useState } from 'react'
import { getDownloadURL, ref } from 'firebase/storage'
import { storage } from '@/services/firebase'
import { IPost } from '@/services/posts/posts.interface'
import { PostActions } from '@/components/ui/post/PostActions'
import { useAppSelector } from '@/redux/store'

export const PostDetail = ({ post }: { post: IPost }) => {
    const commentsRef = useRef<HTMLDivElement>(null)
    const openComments = useAppSelector(
        (state) => state.openedPost.openComments
    )

    const [image, setImage] = useState<string>()

    const scrollToComments = () => {
        console.log('hi')

        commentsRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    useEffect(() => {
        openComments && scrollToComments()
        if (post.image) {
            getDownloadURL(ref(storage, post.image)).then((imageUrl) => {
                setImage(imageUrl)
            })
        }
    }, [])

    return (
        <DialogContent className="w-2/3 min-h-[500px] max-h-[80vh] bg-white">
            {post !== undefined ? (
                <div className="flex">
                    {image !== undefined ? (
                        <div
                            className="w-2/5 bg-cover bg-center rounded-l-md"
                            style={{
                                backgroundImage: `url(${image})`,
                            }}
                        ></div>
                    ) : (
                        <Skeleton className="w-2/5 h-full rounded-md" />
                    )}
                    <div className="w-3/5 px-5 min-h-full overflow-y-scroll no-scrollbar">
                        <div className="relative flex flex-col justify-center py-10 min-h-full">
                            <h4>{post.name}</h4>
                            {post.ingredients.length > 0 && (
                                <>
                                    <p className="mt-3">Ingredients:</p>
                                    <ul className="mb-3">
                                        {post.ingredients.map((ingre) => {
                                            return <li key={ingre}>{ingre}</li>
                                        })}
                                    </ul>
                                </>
                            )}
                            <p>{post.description}</p>
                            <PostActions
                                post={post}
                                commentsAction={scrollToComments}
                                containerClass="absolute bottom-5 left-0"
                            />
                        </div>
                        <div ref={commentsRef} className="py-10">
                            <p>Comments</p>
                        </div>
                    </div>
                </div>
            ) : (
                <Skeleton className="h-full w-full" />
            )}
        </DialogContent>
    )
}
