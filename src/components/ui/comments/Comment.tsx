import { IComment } from '@/services/posts/posts.interface'
import { getDownloadURL, ref } from 'firebase/storage'
import { useEffect, useState } from 'react'
import { storage } from '@/services/firebase'
import { toast } from '@/components/ui/use-toast'
import { Avatar } from '@/components/ui/avatar'

export const Comment = ({ comment }: { comment: IComment }) => {
    const [profilePic, setProfilePic] = useState<string>()

    useEffect(() => {
        getDownloadURL(ref(storage, `${comment.author.id}/profile`))
            .then((imageUrl) => {
                setProfilePic(imageUrl)
            })
            .catch((err) => {
                toast({
                    title: err.message ?? 'Server error',
                    variant: 'destructive',
                })
            })
    }, [comment.author.id])

    return (
        <div className="flex items-start gap-3 w-full">
            <Avatar
                className="h-9 w-9 cursor-pointer"
                style={{
                    backgroundImage: `url(${
                        profilePic !== undefined
                            ? profilePic
                            : '/src/assets/avatar.svg'
                    })`,
                }}
            />
            <div>
                <p className="text-sm font-bold">
                    {comment.author.displayName}
                </p>
                <p className="text-sm flex-grow">{comment.content}</p>
            </div>
        </div>
    )
}
