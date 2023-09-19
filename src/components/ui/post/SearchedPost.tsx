import { Post } from "@/services/posts/posts.interface";
import { getDownloadURL, ref } from "firebase/storage";
import { useEffect, useState } from "react";
import { storage } from "@/services/firebase";
import { Skeleton } from "../skeleton";

export const SearchedPost = ({post}: {post: Post}) => {
    const [image, setImage] = useState<string | undefined>()

    useEffect(() => {
        if(post.image){
            getDownloadURL(ref(storage, post.image))
                .then((imageUrl) => {
                    setImage(imageUrl)
                })
        }
    })

    return(
        <div className="flex w-full gap-3 min-h-[200px] shadow-xl rounded-md">
            {image !== undefined ? (
                <div
                    className="w-2/5 bg-cover rounded-md"
                    style={{
                        backgroundImage: `url(${image})`
                    }}
                ></div>) : <Skeleton className="w-2/5 h-full rounded-md" />
            }

            <div className="w-3/5 relative">
                <div className="h-full flex flex-col gap-3 justify-center">
                    <h4>{post.name}</h4>
                    <p className="text-sm">{post.description}</p>
                </div>
                <div className="flex absolute bottom-3 right-3 gap-2">
                    {post.ingredients.map(ingre => {
                        return <p key={`${post.id}-${ingre}`} className="text-xs text-text-secondary" >{ingre}</p>
                    })}
                </div>
            </div>
        </div>
    )
}