import { Avatar } from '@/components/ui/avatar'
import { useAppSelector } from '@/redux/store'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button/button'
import { Send } from 'lucide-react'
import { forwardRef, useState } from 'react'
import { toast } from '@/components/ui/use-toast'
import { useTranslation } from 'react-i18next'
import { PostService } from '@/services/posts/post.service.ts'
import { IComment } from '@/services/posts/posts.interface.ts'
import { UserService } from '@/services/users/users.service.ts'

export const NewComment = forwardRef<
    HTMLInputElement,
    { postId: string; onSubmit: (comment: IComment) => void }
>(({ postId, onSubmit }, ref) => {
    const currentUser = useAppSelector((state) => state.user)
    const [newComment, setNewComment] = useState<string>('')
    const { t } = useTranslation()

    const submitComment = () => {
        PostService.postComment(postId, newComment)
            .then((comment) => {
                onSubmit(comment)
                setNewComment('')
            })
            .catch((err) => {
                toast({
                    title: err.message ?? t('common.serverError'),
                    variant: 'destructive',
                })
            })
    }

    return (
        <div className="flex items-center gap-3 w-full">
            <Avatar
                className="h-9 w-9 cursor-pointer"
                style={{
                    backgroundImage: `url(${
                        currentUser._id && currentUser.profilePic !== undefined
                            ? UserService.getProfilePic(currentUser._id)
                            : '/src/assets/avatar.svg'
                    })`,
                }}
            />
            <div className="flex items-center gap-3 grow">
                <Input
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="grow"
                    ref={ref}
                />
                <Button variant={'ghost'} size={'icon'} onClick={submitComment}>
                    <Send size={'1.2rem'} className="stroke-gray-400" />
                </Button>
            </div>
        </div>
    )
})
