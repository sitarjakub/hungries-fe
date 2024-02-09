import { useEffect, useState } from 'react'
import { IPost } from '@/services/posts/posts.interface.ts'
import { toast } from '@/components/ui/use-toast.ts'
import { Post } from '@/components/post/post.tsx'
import { SkeletonPost } from '@/components/ui/skeletons/skeleton-post.tsx'
import { Dialog } from '@/components/ui/dialog.tsx'
import { PostDetail } from '@/components/post/post-detail.tsx'
import { useTranslation } from 'react-i18next'
import { PostService } from '@/services/posts/post.service.ts'
import { PostEdit } from '@/components/post/post-edit.tsx'
import { useOpenedPostUrl } from '@/hooks/use-opened-post-url.ts'
import { useEditingPostUrl } from '@/hooks/use-editing-post-url.ts'

export const PostList = ({
  ingredients,
  author,
  verified,
}: {
  ingredients?: string[]
  author?: string
  verified?: boolean
}) => {
  const [posts, setPosts] = useState<IPost[]>([])
  const { t } = useTranslation()

  const { openedPostId, setOpenedPostURL, removeOpenedPostURL } =
    useOpenedPostUrl()
  const { editingPostId, removeEditingPostURL } = useEditingPostUrl()
  const [focusedComments, setFocusedComments] = useState<boolean>(false)

  const fetchPosts = () => {
    PostService.getPosts({ ingredients, author, verified })
      .then((res) => {
        setPosts(res.posts)
      })
      .catch((err) => {
        toast({
          variant: 'error',
          title: err.message ?? t('common.errors.server'),
        })
      })
  }

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      removeOpenedPostURL()
      setFocusedComments(false)
    }
  }

  const handleOpenEditChange = (open: boolean) => {
    if (!open) removeEditingPostURL()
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
                  setOpenedPostURL(post._id)
                }}
                setFocusedComments={() => {
                  setFocusedComments(true)
                }}
                fetchPosts={fetchPosts}
                key={post._id}
              />
            )
          })
        : [...Array(3)].map((_, i) => <SkeletonPost key={i} />)}

      <Dialog open={openedPostId !== undefined} onOpenChange={handleOpenChange}>
        <PostDetail
          fetchPosts={fetchPosts}
          focusedComments={focusedComments}
          setFocusedComments={setFocusedComments}
        />
      </Dialog>

      <Dialog
        open={editingPostId !== undefined}
        onOpenChange={handleOpenEditChange}
      >
        <PostEdit fetchPosts={fetchPosts} />
      </Dialog>
    </div>
  )
}
