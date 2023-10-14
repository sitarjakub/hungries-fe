import { Avatar } from '@/components/ui/avatar'
import { useAppSelector } from '@/redux/store'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button/button'
import { Send } from 'lucide-react'
import { forwardRef, useState } from 'react'
import { arrayUnion, doc, updateDoc } from 'firebase/firestore'
import { db } from '@/services/firebase'
import { toast } from '@/components/ui/use-toast'
import { IComment } from '@/services/posts/posts.interface'
import { useTranslation } from 'react-i18next'

export const NewComment = forwardRef<
    HTMLInputElement,
    { postId: string; onSubmit: (comment: IComment) => void }
>(({ postId, onSubmit }, ref) => {
    const currentUser = useAppSelector((state) => state.user)
    const [newComment, setNewComment] = useState<string>('')
    const { t } = useTranslation()

    const submitComment = () => {
        if (
            currentUser !== undefined &&
            currentUser.id !== undefined &&
            currentUser.displayName !== undefined
        ) {
            const postRef = doc(db, 'posts', postId)
            const commentData = {
                id: `${currentUser.id}${new Date().getTime().toString()}`,
                author: {
                    id: currentUser.id,
                    displayName: currentUser.displayName,
                },
                content: newComment,
            }

            updateDoc(postRef, {
                comments: arrayUnion(commentData),
            })
                .then(() => {
                    onSubmit(commentData)
                    toast({ title: 'Comment submitted' })
                    setNewComment('')
                })
                .catch((err) => {
                    toast({
                        title: err.message ?? t('common.serverError'),
                        variant: 'destructive',
                    })
                })
        }
    }

    return (
        <div className="flex items-center gap-3 w-full">
            <Avatar
                className="h-9 w-9 cursor-pointer"
                style={{
                    backgroundImage: `url(${
                        currentUser.profilePic !== undefined
                            ? currentUser.profilePic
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
