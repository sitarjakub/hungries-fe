import { useAppSelector } from '@/redux/store.ts'
import { Input } from '@/components/ui/input.tsx'
import { Button } from '@/components/ui/button/button.tsx'
import { Send } from 'lucide-react'
import React, { forwardRef, useState } from 'react'
import { toast } from '@/components/ui/use-toast.ts'
import { useTranslation } from 'react-i18next'
import { PostService } from '@/services/posts/post.service.ts'
import { IComment } from '@/services/posts/posts.interface.ts'
import { ProfilePicture } from '@/components/ui/profile-picture.tsx'

export const NewComment = forwardRef<
  HTMLInputElement,
  { postId: string; onSubmit: (comment: IComment) => void }
>(({ postId, onSubmit }, ref) => {
  const currentUser = useAppSelector((state) => state.user)
  const [newComment, setNewComment] = useState<string>('')
  const { t } = useTranslation()

  const submitComment = () => {
    if (currentUser._id === undefined)
      return toast({
        title: t('common.errors.unauthorized'),
        description: t('common.notLogged'),
        variant: 'error',
      })

    PostService.postComment(postId, newComment)
      .then((comment) => {
        onSubmit(comment)
        setNewComment('')
      })
      .catch((err) => {
        toast({
          title: err.message ?? t('common.errors.server'),
          variant: 'error',
        })
      })
  }

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') submitComment()
  }

  return (
    <div className="flex items-center gap-3 w-full">
      <ProfilePicture
        containerClassName={'hidden md:block'}
        userId={currentUser._id}
      />
      <div className="flex items-center gap-3 grow">
        <Input
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          onKeyDown={handleKeyPress}
          label={t('components.postDetail.writeComment')}
          ref={ref}
        />
        <Button
          size={'icon'}
          onClick={submitComment}
          className={'bg-primary hover:brightness-90 transition-all p-2'}
        >
          <Send size={'1rem'} className="stroke-white mt-[1px] mr-[1px]" />
        </Button>
      </div>
    </div>
  )
})
