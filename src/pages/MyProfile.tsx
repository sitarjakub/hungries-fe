import { ChangeEvent, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IUser } from '@/services/users/users.interface'
import { toast } from '@/components/ui/use-toast'
import { Avatar } from '@/components/ui/avatar'
import { SkeletonProfile } from '@/components/ui/skeletons/SkeletonProfile'
import { Button } from '@/components/ui/button/button'
import { useAppDispatch, useAppSelector } from '@/redux/store'
import { setCurrentUser } from '@/redux/user/userSlice'
import { PostList } from '@/components/ui/post/PostList'
import { useTranslation } from 'react-i18next'
import { UserService } from '@/services/users/users.service'

export const MyProfile = () => {
    const currentUser = useAppSelector((state) => state.user)
    const dispatch = useAppDispatch()
    const [user, setUser] = useState<IUser | undefined>()
    const navigate = useNavigate()
    const { t } = useTranslation()

    const uploadProfilePic = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.length === 1) {
            // upload profile pic
        }
    }

    useEffect(() => {
        UserService.whoAmI()
    }, [currentUser.id, navigate])

    return (
        <div className="flex flex-col h-full justify-center w-2/3 mx-auto py-[100px]">
            {user !== undefined ? (
                <div className="flex items-center gap-3 mb-10">
                    <div>
                        <input
                            id="uploadProfilePicInput"
                            type="file"
                            style={{ display: 'none' }}
                            onChange={(e) => uploadProfilePic(e)}
                            multiple={false}
                        />
                        <Button
                            variant={'ghost'}
                            onClick={() => {
                                document
                                    .getElementById('uploadProfilePicInput')
                                    ?.click()
                            }}
                        >
                            <Avatar
                                className="h-16 w-16"
                                style={{
                                    backgroundImage: `url(${
                                        currentUser.profilePic !== undefined
                                            ? currentUser.profilePic
                                            : '/src/assets/avatar.svg'
                                    })`,
                                }}
                            />
                        </Button>
                    </div>

                    <div>
                        <p className="text-xl">{user.displayName}</p>
                    </div>
                </div>
            ) : (
                <SkeletonProfile />
            )}

            {/* <PostList query={searchQuery} /> */}
        </div>
    )
}
