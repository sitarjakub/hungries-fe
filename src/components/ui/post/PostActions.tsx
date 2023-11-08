import { Heart, MessageCircle, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button/button'
import { IPost } from '@/services/posts/posts.interface'
import { useState } from 'react'
import { toast } from '@/components/ui/use-toast'
import { cn } from '@/lib/utils'
import { useTranslation } from 'react-i18next'
import { useAppSelector } from '@/redux/store.ts'
import { PostService } from '@/services/posts/post.service.ts'

export const PostActions = ({
    post,
    commentsAction,
    containerClass,
    fetchPosts,
}: {
    post: IPost
    commentsAction: () => void
    containerClass?: string
    fetchPosts: () => void
}) => {
    const currentUser = useAppSelector((state) => state.user)
    const { t } = useTranslation()
    const [liked, setLiked] = useState<boolean>(
        currentUser._id !== undefined && post.likes.includes(currentUser._id)
    )

    const likePost = () => {
        setLiked((prev) => !prev)
        PostService.likePost(post._id)
            .then((newPost) => {
                setLiked(
                    currentUser._id !== undefined &&
                        newPost.likes.includes(currentUser._id)
                )
            })
            .catch((err) => {
                toast({
                    title: err.message ?? t('common.serverError'),
                    variant: 'destructive',
                })
            })
    }

    const deletePost = () => {
        PostService.deletePost(post._id)
            .then(() => {
                toast({ title: t('components.postActions.postDeleted') })
                fetchPosts()
            })
            .catch((err) => {
                toast({
                    title:
                        err.message ?? 'Error occurred when deleting the post',
                    variant: 'destructive',
                })
            })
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

            {currentUser._id !== undefined &&
                post.author === currentUser._id && (
                    <Button
                        variant={'ghost'}
                        size={'icon'}
                        onClick={deletePost}
                    >
                        <Trash2 size={'1rem'} className="stroke-gray-400" />
                    </Button>
                )}
        </div>
    )
}
