import { ChangeEvent, useEffect, useState } from "react"
import { Post } from "@/services/posts/posts.interface"
import { SearchedPost } from "@/components/ui/post/SearchedPost"
import { SkeletonPost } from "@/components/ui/skeletons/SkeletonPost"
import { auth, db, storage } from "@/services/firebase"
import { useNavigate } from "react-router-dom"
import { IUser } from "@/services/users/users.interface"
import { collection, doc, getDoc, getDocs, query, updateDoc, where } from "firebase/firestore"
import { toast } from "@/components/ui/use-toast"
import { Skeleton } from "@/components/ui/skeleton"
import { getDownloadURL, ref, uploadBytes } from "firebase/storage"
import { Avatar } from "@/components/ui/avatar"
import { SkeletonProfile } from "@/components/ui/skeletons/SkeletonProfile"

export const Profile = () => {
    const [posts, setPosts] = useState<Post[]>([])
    const [user, setUser] = useState<IUser | undefined>()
    const [profilePic, setProfilePic] = useState<string | undefined>()
    const navigate = useNavigate()

    const uploadProfilePic = (e: ChangeEvent<HTMLInputElement>) => {
        if(e.target.files?.length === 1){
            if(user !== undefined){
                const storageRef = ref(storage, `${user.id}/profile`);
                uploadBytes(storageRef, e.target.files[0])
                    .then(uploadResult => {
                        const userRef = doc(db, "users", user.id)
                        updateDoc(userRef, {
                            profilePic: uploadResult.ref.fullPath
                        })
                            .then(() => {
                                setUser(prev => {
                                    if(prev === undefined){
                                        toast({
                                            title: "Server error",
                                            variant: 'destructive',
                                        })
                                        
                                        return undefined
                                    }else{
                                        return {
                                            ...prev,
                                            profilePic: uploadResult.ref.fullPath
                                        }                                    
                                    }

                                })
                            })
                            .catch(err => {
                                toast({
                                    title: err.message ?? "Server error",
                                    variant: 'destructive',
                                })
                            })
                    })
                    .catch(err => {
                        toast({
                            title: err.message ?? "Server error",
                            variant: 'destructive',
                        })
                    })
            }else{

            }
        }
    }

    useEffect(() => {
        const userId = auth.currentUser?.uid
        if(userId === undefined) navigate('/')
        else {
            const userRef = doc(db, "users", userId)
            getDoc(userRef)
                .then(newUser => {
                    const newUserData = {
                        id: newUser.id,
                        ...newUser.data()
                    } as IUser
                    setUser(newUserData)
                    if(newUserData.profilePic !== undefined){
                        getDownloadURL(ref(storage, newUserData.profilePic))
                            .then((imageUrl) => {
                                setProfilePic(imageUrl)
                            })
                    }
                })
                .catch(err => {
                    toast({
                        title: err.message ?? "Server error",
                        variant: "destructive"
                    })
                })
            
            const q = query(collection(db, "posts"), where("author.id", "==", userId))
            getDocs(q)
                .then(result => {
                    setPosts([])
                    if(result.empty){
                        toast({ title: "Nothing found", variant: "destructive" })
                    }else{
                        result.forEach(doc => {
                            setPosts(prev => [
                                ...prev,
                                {
                                    id: doc.id,
                                    ...doc.data()
                                } as Post
                            ])
                        })
                    }
                })
                .catch(err => {
                    toast({ title: err.message ?? "Server error" })
                })
        }
    }, [])

    return(
        <div className="flex flex-col h-full justify-center w-2/3 mx-auto py-[100px]">
            {user !== undefined ? (
                <div className="flex items-center gap-3 mb-10">
                    {profilePic !== undefined ? (
                        <Avatar className="h-16 w-16" style={{ backgroundImage: `url(${profilePic})` }} />
                    ) : (
                        <>
                            <input id="uploadProfilePicInput" type="file" style={{ display: 'none' }} onChange={e => uploadProfilePic(e)} multiple={false} />
                            <Skeleton className="h-16 w-16 rounded-full" onClick={() => {
                                document.getElementById('uploadProfilePicInput')?.click()
                            }} />
                        </>
                    )}
                    <div>
                        <p className="text-xl">{user.email}</p>
                    </div>
                </div>
            ) : <SkeletonProfile />}
            <div className="flex flex-col w-full gap-8 mt-10">
                {posts.length > 0 ? (
                    posts.map(post => {
                        return <SearchedPost post={post} key={post.id} />
                    })
                ) : (
                    [...Array(3)].map((x, i) =>
                        <SkeletonPost key={i} />
                    )
                )}
            </div>
        </div>
    )
}