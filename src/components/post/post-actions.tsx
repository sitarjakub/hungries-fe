import { Heart, Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button/button.tsx'
import { IPost } from '@/services/posts/posts.interface.ts'
import { useState } from 'react'
import { toast } from '@/components/ui/use-toast.ts'
import { cn } from '@/lib/utils.ts'
import { useTranslation } from 'react-i18next'
import { useAppSelector } from '@/redux/store.ts'
import { PostService } from '@/services/posts/post.service.ts'
import { useEditingPostUrl } from '@/hooks/use-editing-post-url.ts'

export const PostActions = ({
  post,
  containerClass,
  fetchPosts,
}: {
  post: IPost
  commentsAction: () => void
  containerClass?: string
  fetchPosts: () => void
}) => {
  const currentUser = useAppSelector((state) => state.user)
  const { t } = useTranslation()
  const { setEditingPostURL } = useEditingPostUrl()

  const [liked, setLiked] = useState<boolean>(
    currentUser._id !== undefined && post.likes.includes(currentUser._id)
  )
  const [likesCount, setLikesCount] = useState<number>(post.likes.length)

  // const handleCopyLink = () => {
  //   navigator.clipboard
  //     .writeText(`${window.location.origin}?view=${post._id}`)
  //     .then(() => {
  //       toast({
  //         title: t('components.postActions.linkCopied'),
  //       })
  //     })
  // }

  const likePost = () => {
    if (currentUser._id === undefined)
      return toast({
        title: t('common.errors.unauthorized'),
        description: t('common.notLogged'),
        variant: 'error',
      })

    setLiked((prev) => !prev)
    PostService.likePost(post._id)
      .then((newPost) => {
        const isLiked =
          currentUser._id !== undefined &&
          newPost.likes.includes(currentUser._id)

        setLiked(isLiked)
        setLikesCount((prev) => (isLiked ? prev + 1 : prev - 1))
      })
      .catch((err) => {
        toast({
          title: err.message ?? t('common.errors.server'),
          variant: 'error',
        })
      })
  }

  const deletePost = () => {
    PostService.deletePost(post._id)
      .then(() => {
        toast({ title: t('components.postActions.postDeleted') })
        fetchPosts()
      })
      .catch((err) => {
        toast({
          title: err.message ?? 'Error occurred when deleting the post',
          variant: 'error',
        })
      })
  }

  return (
    <div className={cn('flex gap-3', containerClass)}>
      <Button
        className={'group flex gap-1 items-center'}
        size={'icon'}
        onClick={likePost}
      >
        <Heart
          size={'1rem'}
          className={cn(
            'group-hover:animate-bounce-once',
            liked ? 'fill-red-400 stroke-red-400' : 'stroke-text-primary'
          )}
        />
        <p>{likesCount}</p>
      </Button>

      {/*<Button*/}
      {/*  className={'hover:animate-bounce-once'}*/}
      {/*  size={'icon'}*/}
      {/*  onClick={commentsAction}*/}
      {/*>*/}
      {/*  <MessageCircle size={'1rem'} className="stroke-text-primary" />*/}
      {/*</Button>*/}

      {/*<Button*/}
      {/*  className={'hover:animate-bounce-once'}*/}
      {/*  size={'icon'}*/}
      {/*  onClick={handleCopyLink}*/}
      {/*>*/}
      {/*  <Share size={'1rem'} className="stroke-text-primary" />*/}
      {/*</Button>*/}

      {currentUser._id !== undefined && post.author === currentUser._id && (
        <>
          <Button
            className={'hover:animate-bounce-once'}
            size={'icon'}
            onClick={() => setEditingPostURL(post._id)}
          >
            <Pencil size={'1rem'} className="stroke-text-primary" />
          </Button>

          <Button
            className={'hover:animate-bounce-once'}
            size={'icon'}
            onClick={deletePost}
          >
            <Trash2 size={'1rem'} className="stroke-text-primary" />
          </Button>
        </>
      )}
    </div>
  )
}
