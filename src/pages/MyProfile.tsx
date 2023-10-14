import { ChangeEvent, useEffect, useState } from 'react'
import { db, storage } from '@/services/firebase'
import { useNavigate } from 'react-router-dom'
import { IUser } from '@/services/users/users.interface'
import {
    collection,
    doc,
    getDoc,
    query,
    updateDoc,
    where,
} from 'firebase/firestore'
import { toast } from '@/components/ui/use-toast'
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage'
import { Avatar } from '@/components/ui/avatar'
import { SkeletonProfile } from '@/components/ui/skeletons/SkeletonProfile'
import { Button } from '@/components/ui/button/button'
import { useAppDispatch, useAppSelector } from '@/redux/store'
import { setCurrentUser } from '@/redux/user/userSlice'
import { PostList } from '@/components/ui/post/PostList'
import { useTranslation } from 'react-i18next'

export const MyProfile = () => {
    const currentUser = useAppSelector((state) => state.user)
    const dispatch = useAppDispatch()
    const [user, setUser] = useState<IUser | undefined>()
    const navigate = useNavigate()
    const searchQuery = query(
        collection(db, 'posts'),
        where('author.id', '==', currentUser.id)
    )
    const { t } = useTranslation()

    const uploadProfilePic = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.length === 1) {
            if (user !== undefined) {
                const storageRef = ref(storage, `${user.id}/profile`)
                uploadBytes(storageRef, e.target.files[0])
                    .then((uploadResult) => {
                        const userRef = doc(db, 'users', user.id)
                        updateDoc(userRef, {
                            profilePic: uploadResult.ref.fullPath,
                        })
                            .then(() => {
                                getDownloadURL(
                                    ref(storage, uploadResult.ref.fullPath)
                                )
                                    .then((imageUrl) => {
                                        dispatch(
                                            setCurrentUser({
                                                ...currentUser,
                                                profilePic: imageUrl,
                                            })
                                        )

                                        setUser((prev) => {
                                            if (prev === undefined) {
                                                toast({
                                                    title: t('common.serverError'),
                                                    variant: 'destructive',
                                                })

                                                return undefined
                                            } else {
                                                return {
                                                    ...prev,
                                                    profilePic:
                                                        uploadResult.ref
                                                            .fullPath,
                                                }
                                            }
                                        })
                                    })
                                    .catch((err) => {
                                        toast({
                                            title: t('pages.myProfile.messages.refreshRequired'),
                                            description:
                                                err.message ?? t('pages.myProfile.messages.imageUploaded'),
                                        })
                                    })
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
                return null
                // TODO: Register popup
            }
        }
    }

    useEffect(() => {
        if (currentUser.id === undefined) navigate('/')
        else {
            const userRef = doc(db, 'users', currentUser.id)
            getDoc(userRef)
                .then((newUser) => {
                    const newUserData = {
                        id: newUser.id,
                        ...newUser.data(),
                    } as IUser
                    setUser(newUserData)
                })
                .catch((err) => {
                    toast({
                        title: err.message ?? t('common.serverError'),
                        variant: 'destructive',
                    })
                })
        }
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

            <PostList query={searchQuery} />
        </div>
    )
}
