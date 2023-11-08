import { IComment } from '@/services/posts/posts.interface'
import { Avatar } from '@/components/ui/avatar'
import { UserService } from '@/services/users/users.service.ts'

export const Comment = ({ comment }: { comment: IComment }) => {
    return (
        <></>
        // <div className="flex items-start gap-3 w-full">
        //     <Avatar
        //         className="h-9 w-9 cursor-pointer"
        //         style={{
        //             backgroundImage: `url(${
        //                 comment.author.profilePic
        //                     ? UserService.getProfilePic(comment.author._id)
        //                     : '/src/assets/avatar.svg'
        //             })`,
        //         }}
        //     />
        //     <div>
        //         <p className="text-sm font-bold">
        //             {comment.author.displayName}
        //         </p>
        //         <p className="text-sm flex-grow">{comment.content}</p>
        //     </div>
        // </div>
    )
}
