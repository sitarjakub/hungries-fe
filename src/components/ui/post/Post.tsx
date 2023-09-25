import { IPost } from '@/services/posts/posts.interface'
import { getDownloadURL, ref } from 'firebase/storage'
import { useEffect, useState } from 'react'
import { auth, db, storage } from '@/services/firebase'
import { Skeleton } from '@/components/ui/skeleton'
import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/button/button'
import { arrayRemove, arrayUnion, doc, updateDoc } from 'firebase/firestore'
import { useToast } from '@/components/ui/use-toast'

export const Post = ({ post }: { post: IPost }) => {
    const currentUser = auth.currentUser
    const { toast } = useToast()

    const [image, setImage] = useState<string | undefined>()
    const [postData, setPostData] = useState<IPost>(post)

    const likePost = () => {
        if (currentUser !== null) {
            const postRef = doc(db, 'posts', postData.id)
            if (postData.likes.includes(currentUser.uid)) {
                updateDoc(postRef, {
                    likes: arrayRemove(currentUser.uid),
                })
                    .then(() => {
                        const userRef = doc(db, 'users', currentUser.uid)
                        updateDoc(userRef, {
                            likes: arrayRemove(postData.id),
                        })
                            .then(() => {
                                setPostData((prev) => {
                                    return {
                                        ...prev,
                                        likes: prev.likes.filter(
                                            (like) => like !== currentUser.uid
                                        ),
                                    }
                                })
                            })
                            .catch((err) => {
                                toast({
                                    title: err.message ?? 'Server error',
                                    variant: 'destructive',
                                })
                            })
                    })
                    .catch((err) => {
                        toast({
                            title: err.message ?? 'Server error',
                            variant: 'destructive',
                        })
                    })
            } else {
                updateDoc(postRef, {
                    likes: arrayUnion(currentUser.uid),
                })
                    .then(() => {
                        const userRef = doc(db, 'users', currentUser.uid)
                        updateDoc(userRef, {
                            likes: arrayUnion(postData.id),
                        })
                            .then(() => {
                                setPostData((prev) => {
                                    return {
                                        ...prev,
                                        likes: [...prev.likes, currentUser.uid],
                                    }
                                })
                            })
                            .catch((err) => {
                                toast({
                                    title: err.message ?? 'Server error',
                                    variant: 'destructive',
                                })
                            })
                    })
                    .catch((err) => {
                        toast({
                            title: err.message ?? 'Server error',
                            variant: 'destructive',
                        })
                    })
            }
        } else {
            // TODO: Register popup window
        }
    }

    useEffect(() => {
        if (postData.image) {
            getDownloadURL(ref(storage, postData.image)).then((imageUrl) => {
                setImage(imageUrl)
            })
        }
    })

    return (
        <div className="flex w-full gap-3 min-h-[200px] shadow-xl rounded-md">
            {image !== undefined ? (
                <div
                    className="w-2/5 bg-cover rounded-md"
                    style={{
                        backgroundImage: `url(${image})`,
                    }}
                ></div>
            ) : (
                <Skeleton className="w-2/5 h-full rounded-md" />
            )}

            <div className="w-3/5 relative">
                <Button
                    className="absolute top-3 right-3"
                    variant={'ghost'}
                    size={'icon'}
                    onClick={likePost}
                >
                    <Heart
                        size={'1rem'}
                        className={
                            currentUser !== null &&
                            postData.likes.includes(currentUser.uid)
                                ? 'fill-red-400 stroke-red-400'
                                : 'stroke-gray-400'
                        }
                    />
                </Button>

                <div className="h-full flex flex-col gap-3 justify-center">
                    <h4>{postData.name}</h4>
                    <p className="text-sm">{postData.description}</p>
                </div>
                <div className="flex absolute bottom-3 right-3 gap-2">
                    {postData.ingredients.map((ingre) => {
                        return (
                            <p
                                key={`${postData.id}-${ingre}`}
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
