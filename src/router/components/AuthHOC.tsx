import { Navbar } from '@/components/navbar/Navbar'
import { onAuthStateChanged } from 'firebase/auth'
import { auth, db, storage } from '@/services/firebase'
import { useAppDispatch, useAppSelector } from '@/redux/store'
import { removeCurrentUser, setCurrentUser } from '@/redux/user/userSlice'
import { ComponentType } from 'react'
import { Navigate } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { IUser } from '@/services/users/users.interface'
import { getDownloadURL, ref } from 'firebase/storage'
import { useToast } from '@/components/ui/use-toast'
import { PostDetail } from '@/components/ui/post/PostDetail'
import { Dialog } from '@/components/ui/dialog'
import { closePost } from '@/redux/openedPost/openedPostSlice'

export const AuthHOC = (Component: ComponentType, authenticate?: boolean) => {
    const dispatch = useAppDispatch()
    const userId = useAppSelector((state) => state.user.id)
    const openedPost = useAppSelector((state) => state.openedPost.post)
    const updatePosts = useAppSelector((state) => state.openedPost.updatePosts)
    const { toast } = useToast()

    onAuthStateChanged(auth, (user) => {
        if (user) {
            const userRef = doc(db, 'users', user.uid)
            getDoc(userRef)
                .then((newUser) => {
                    const newUserData = newUser.data() as IUser
                    if (newUserData.profilePic !== undefined) {
                        getDownloadURL(
                            ref(storage, newUserData.profilePic)
                        ).then((imageUrl) => {
                            dispatch(
                                setCurrentUser({
                                    id: user.uid,
                                    displayName: newUserData.displayName,
                                    email: user.email ?? 'undefined',
                                    profilePic: imageUrl,
                                })
                            )
                        })
                    } else {
                        dispatch(
                            setCurrentUser({
                                id: user.uid,
                                displayName: newUserData.displayName,
                                email: user.email ?? 'undefined',
                            })
                        )
                    }
                })
                .catch((err) => {
                    toast({
                        title: err.message ?? 'Server error',
                        variant: 'destructive',
                    })
                })
        } else {
            dispatch(removeCurrentUser())
        }
    })

    const handleOpenChange = (open: boolean) => {
        if (!open) dispatch(closePost())
    }

    return (authenticate === true && userId !== undefined) ||
        authenticate !== true ? (
        <div className="w-100 flex min-h-screen">
            <div className="fixed top-0 left-0 overflow-hidden w-2/5 h-screen picnic-img bg-cover"></div>
            <div className="ml-auto w-3/5 min-h-screen">
                <Navbar />
                <Component />
                <Dialog
                    open={openedPost !== undefined}
                    onOpenChange={handleOpenChange}
                >
                    {openedPost !== undefined && updatePosts !== undefined && (
                        <PostDetail
                            post={openedPost}
                            updatePosts={updatePosts}
                        />
                    )}
                </Dialog>
            </div>
        </div>
    ) : (
        <Navigate to={'/login'} />
    )
}
