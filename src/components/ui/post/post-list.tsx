import { useEffect, useState } from 'react'
import { IPost } from '@/services/posts/posts.interface'
import { toast } from '@/components/ui/use-toast'
import { Post } from '@/components/ui/post/post.tsx'
import { SkeletonPost } from '@/components/ui/skeletons/skeleton-post.tsx'
import { Dialog } from '@/components/ui/dialog'
import { PostDetail } from '@/components/ui/post/post-detail.tsx'
import { useTranslation } from 'react-i18next'
import { PostService } from '@/services/posts/post.service'

export const PostList = ({
  ingredients,
  author,
}: {
  ingredients?: string[]
  author?: string
}) => {
  const [posts, setPosts] = useState<IPost[]>([])
  const [openedPost, setOpenedPost] = useState<IPost>()
  const [focusedComments, setFocusedComments] = useState<boolean>(false)
  const { t } = useTranslation()

  const fetchPosts = () => {
    PostService.getPosts({ ingredients, author })
      .then((res) => {
        setPosts(res.posts)
      })
      .catch((err) => {
        toast({
          variant: 'destructive',
          title: err.message ?? t('common.serverError'),
        })
      })
  }

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setOpenedPost(undefined)
      setFocusedComments(false)
    }
  }

  useEffect(() => {
    fetchPosts()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ingredients, author])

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
                setFocusedComments={() => {
                  setOpenedPost(post)
                  setFocusedComments(true)
                }}
                fetchPosts={fetchPosts}
                key={post._id}
              />
            )
          })
        : [...Array(3)].map((_, i) => <SkeletonPost key={i} />)}

      <Dialog open={openedPost !== undefined} onOpenChange={handleOpenChange}>
        {openedPost !== undefined && (
          <PostDetail
            post={openedPost}
            fetchPosts={fetchPosts}
            focusedComments={focusedComments}
            setFocusedComments={setFocusedComments}
          />
        )}
      </Dialog>
    </div>
  )
}
