import { useEffect, useState } from 'react'
import { IPost } from '@/services/posts/posts.interface'
import { toast } from '@/components/ui/use-toast'
import { Post } from '@/components/ui/post/Post'
import { SkeletonPost } from '@/components/ui/skeletons/SkeletonPost'
import { Dialog } from '@/components/ui/dialog'
import { PostDetail } from '@/components/ui/post/PostDetail'
import { useTranslation } from 'react-i18next'

export const PostList = () => {
    const [posts, setPosts] = useState<IPost[]>([])
    const [openedPost, setOpenedPost] = useState<IPost>()
    const { t } = useTranslation()

    const fetchPosts = () => {}

    const handleOpenChange = (open: boolean) => {
        if (!open) setOpenedPost(undefined)
    }

    useEffect(() => {
        fetchPosts()
    }, [])

    return (
        <div className="flex flex-col w-full gap-8 mt-10">
            {posts.length > 0
                ? posts.map((post) => {
                      return (
                          <Post
                              post={post}
                              openPost={() => {
                                  setOpenedPost(post)
                              }}
                              key={post.id}
                          />
                      )
                  })
                : [...Array(3)].map((_, i) => <SkeletonPost key={i} />)}

            <Dialog
                open={openedPost !== undefined}
                onOpenChange={handleOpenChange}
            >
                {openedPost !== undefined && <PostDetail post={openedPost} />}
            </Dialog>
        </div>
    )
}
