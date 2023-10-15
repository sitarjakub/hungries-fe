import { Heart, MessageCircle, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button/button'
import { IPost } from '@/services/posts/posts.interface'
import { useState } from 'react'
import { toast } from '@/components/ui/use-toast'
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
    const [liked, setLiked] = useState<boolean>(false)

    const likePost = () => {}

    const deletePost = () => {}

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

            {false && (
                <Button variant={'ghost'} size={'icon'} onClick={deletePost}>
                    <Trash2 size={'1rem'} className="stroke-gray-400" />
                </Button>
            )}
        </div>
    )
}
