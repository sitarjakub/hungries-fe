import { useEffect, useState } from "react"
import { Post } from "../services/posts/posts.interface"
import { PostsService } from "../services/posts/posts.service"

export const Homepage = () => {
    const [posts, setPosts] = useState<Post[]>([])

    useEffect(() => {
        const getPosts = async () => {
            PostsService.getAllPosts()
                .then(res => {
                    setPosts(res.posts)
                })
        }

        getPosts()
    }, [])

    return(
        <>
            <h1>Homepage</h1>
            {posts.length > 0 && posts.map(post => {
                return(
                    <div key={post._id}>
                        <p>{post.author}</p>
                        <p>{post.name}</p>
                    </div>
                )
            })}
        </>
    )
}