import { IComment } from '@/services/posts/posts.interface'
import { Avatar } from '@/components/ui/avatar'
import { UserService } from '@/services/users/users.service.ts'
import { useEffect, useState } from 'react'
import { IUserBrief } from '@/services/users/users.interface.ts'

export const Comment = ({ comment }: { comment: IComment }) => {
    const [author, setAuthor] = useState<IUserBrief>()

    useEffect(() => {
        UserService.getUserBrief(comment.author).then((res) => {
            setAuthor(res)
        })
    }, [comment.author])

    return (
        <div className="flex items-start gap-3 w-full">
            <Avatar
                className="h-9 w-9 cursor-pointer"
                style={{
                    backgroundImage: `url(${
                        author?.profilePic
                            ? UserService.getProfilePic(comment.author)
                            : '/src/assets/avatar.svg'
                    })`,
                }}
            />
            <div>
                <p className="text-sm font-bold">
                    {author?.displayName ?? '...'}
                </p>
                <p className="text-sm flex-grow">{comment.content}</p>
            </div>
        </div>
    )
}
