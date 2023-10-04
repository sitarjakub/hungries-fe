import { Query, getDocs } from 'firebase/firestore'
import { useEffect, useState } from 'react'
import { IPost } from '@/services/posts/posts.interface'
import { toast } from '@/components/ui/use-toast'
import { Post } from '@/components/ui/post/Post'
import { SkeletonPost } from '@/components/ui/skeletons/SkeletonPost'

export const PostList = ({ query }: { query: Query }) => {
    const [posts, setPosts] = useState<IPost[]>([])

    const fetchPosts = () => {
        getDocs(query)
            .then((result) => {
                setPosts([])
                if (result.empty) {
                    toast({ title: 'Nothing found' })
                } else {
                    result.forEach((doc) => {
                        setPosts((prev) => [
                            ...prev,
                            {
                                id: doc.id,
                                ...doc.data(),
                            } as IPost,
                        ])
                    })
                }
            })
            .catch((err) => {
                toast({ title: err.message ?? 'Server error' })
            })
    }

    useEffect(() => {
        fetchPosts()
    }, [query])

    return (
        <div className="flex flex-col w-full gap-8 mt-10">
            {posts.length > 0
                ? posts.map((post) => {
                      return (
                          <Post
                              post={post}
                              updatePosts={fetchPosts}
                              key={post.id}
                          />
                      )
                  })
                : [...Array(3)].map((_, i) => <SkeletonPost key={i} />)}
        </div>
    )
}
