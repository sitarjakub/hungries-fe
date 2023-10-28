import { IComment } from '@/services/posts/posts.interface'
import { useEffect, useState } from 'react'
import { toast } from '@/components/ui/use-toast'
import { Avatar } from '@/components/ui/avatar'
import { useTranslation } from 'react-i18next'

export const Comment = ({ comment }: { comment: IComment }) => {
    // const [profilePic, setProfilePic] = useState<string>()
    const { t } = useTranslation()

    useEffect(() => {
        // get data
    }, [comment.author._id])

    return (
        <div className="flex items-start gap-3 w-full">
            <Avatar
                className="h-9 w-9 cursor-pointer"
                // style={{
                //     backgroundImage: `url(${
                //         profilePic !== undefined
                //             ? profilePic
                //             : '/src/assets/avatar.svg'
                //     })`,
                // }}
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
