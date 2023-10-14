import { Heart, MessageCircle, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button/button'
import { IPost } from '@/services/posts/posts.interface'
import { useState } from 'react'
import { auth, db } from '@/services/firebase'
import { toast } from '@/components/ui/use-toast'
import {
    arrayRemove,
    arrayUnion,
    deleteDoc,
    doc,
    updateDoc,
} from 'firebase/firestore'
import { cn } from '@/lib/utils'
import { useTranslation } from 'react-i18next'

export const PostActions = ({
    post,
    commentsAction,
    containerClass,
}: {
    post: IPost
    commentsAction: () => void
    containerClass?: string
}) => {
    const { t } = useTranslation()
    const currentUser = auth.currentUser
    const [liked, setLiked] = useState<boolean>(
        currentUser ? post.likes.includes(currentUser.uid) : false
    )

    const likePost = () => {
        if (currentUser !== null) {
            const postRef = doc(db, 'posts', post.id)
            if (liked) {
                updateDoc(postRef, {
                    likes: arrayRemove(currentUser.uid),
                })
                    .then(() => {
                        const userRef = doc(db, 'users', currentUser.uid)
                        updateDoc(userRef, {
                            likes: arrayRemove(post.id),
                        })
                            .then(() => {
                                setLiked(false)
                            })
                            .catch((err) => {
                                toast({
                                    title: err.message ?? t('common.serverError'),
                                    variant: 'destructive',
                                })
                            })
                    })
                    .catch((err) => {
                        toast({
                            title: err.message ?? t('common.serverError'),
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
                            likes: arrayUnion(post.id),
                        })
                            .then(() => {
                                setLiked(true)
                            })
                            .catch((err) => {
                                toast({
                                    title: err.message ?? t('common.serverError'),
                                    variant: 'destructive',
                                })
                            })
                    })
                    .catch((err) => {
                        toast({
                            title: err.message ?? t('common.serverError'),
                            variant: 'destructive',
                        })
                    })
            }
        } else {
            // TODO: Register popup window
        }
    }

    const deletePost = () => {
        if (currentUser !== null && currentUser.uid === post.author.id) {
            const postRef = doc(db, 'posts', post.id)
            deleteDoc(postRef)
                .then(() => {
                    toast({ title: 'Post deleted' })
                })
                .catch((err) => {
                    toast({
                        title: err.message ?? t('common.serverError'),
                        variant: 'destructive',
                    })
                })
        } else {
            toast({
                title: "You're not the author",
                variant: 'destructive',
            })
        }
    }

    return (
        <div className={cn('flex gap-3', containerClass)}>
            <Button variant={'ghost'} size={'icon'} onClick={likePost}>
                <Heart
                    size={'1rem'}
                    className={
                        liked
                            ? 'fill-red-400 stroke-red-400'
                            : 'stroke-gray-400'
                    }
                />
            </Button>

            <Button variant={'ghost'} size={'icon'} onClick={commentsAction}>
                <MessageCircle size={'1rem'} className="stroke-gray-400" />
            </Button>

            {currentUser && currentUser.uid === post.author.id && (
                <Button variant={'ghost'} size={'icon'} onClick={deletePost}>
                    <Trash2 size={'1rem'} className="stroke-gray-400" />
                </Button>
            )}
        </div>
    )
}
