import { IPost } from '@/services/posts/posts.interface.ts'
import { PostService } from '@/services/posts/post.service.ts'
import { Skeleton } from '@/components/ui/skeleton.tsx'
import { DialogContent } from '@/components/ui/dialog.tsx'
import { cn } from '@/lib/utils.ts'
import { Image } from 'lucide-react'
import { ChangeEvent, useEffect, useRef, useState } from 'react'
import {
  MultiSelect,
  MultiSelectItem,
} from '@/components/ui/multiselect/multiselect.tsx'
import { Input } from '@/components/ui/input.tsx'
import { HtmlEditor } from '@/components/ui/editor/html-editor.tsx'
import { EditorState } from 'draft-js'
import { toast } from '@/components/ui/use-toast.ts'
import { useTranslation } from 'react-i18next'
import { stateFromHTML } from 'draft-js-import-html'
import { Button } from '@/components/ui/button/button.tsx'
import { useEditingPostUrl } from '@/hooks/use-editing-post-url.ts'

export const PostEdit = ({ fetchPosts }: { fetchPosts: () => void }) => {
  const { t } = useTranslation()
  const { editingPostId, removeEditingPostURL } = useEditingPostUrl()
  const [post, setPost] = useState<IPost>()

  const [name, setName] = useState<string>('')
  const [description, setDescription] = useState<string>('')

  const [newIngredient, setNewIngredient] = useState<string>('')
  const [multiselectIngredients, setMultiselectIngredients] = useState<
    MultiSelectItem[]
  >([])

  const [newTag, setNewTag] = useState<string>('')
  const [multiselectTags, setMultiselectTags] = useState<MultiSelectItem[]>([])

  const uploadPicInput = useRef<HTMLInputElement>(null)
  const [pictureTimeStamp, setPictureTimestamp] = useState<number>(Date.now())

  const handleUploadPic = (e: ChangeEvent<HTMLInputElement>) => {
    if (post === undefined) return
    if (e.target.files !== null && e.target.files.length > 1)
      return toast({
        title: t('components.postEdit.errors.multipleFiles'),
        variant: 'error',
      })

    if (e.target.files !== null && e.target.files.length === 1) {
      PostService.uploadPostPicture(post._id, e.target.files[0])
        .then(() => {
          setPictureTimestamp(Date.now())
        })
        .catch((err) => {
          toast({
            description:
              err.message ?? t('pages.createPost.messages.imageUploadError'),
            variant: 'warning',
          })
        })
    }
  }

  const handleSubmit = () => {
    if (post === undefined) return
    PostService.updatePost(post._id, {
      name,
      description,
      ingredients: multiselectIngredients
        .filter((i) => i.selected)
        .map((i) => i.value),
      tags: multiselectTags.filter((i) => i.selected).map((i) => i.value),
    })
      .then(() => {
        toast({
          title: t('components.postEdit.success'),
          variant: 'success',
        })
      })
      .catch((err) => {
        toast({
          title: t('components.postEdit.errors.update'),
          description: err.message,
          variant: 'error',
        })
      })

    fetchPosts()
    removeEditingPostURL()
  }

  useEffect(() => {
    if (editingPostId === undefined) return
    PostService.getSinglePost(editingPostId)
      .then((res) => {
        setPost(res)
        setMultiselectIngredients(
          res.ingredients.map((i) => ({ value: i, label: i, selected: true }))
        )

        PostService.getPostsTags(res._id)
          .then((resTags) => {
            setMultiselectTags(
              resTags.map((i) => ({
                value: i._id,
                label: i.name,
                selected: true,
              }))
            )
          })
          .catch((err) => {
            toast({
              title: t('components.taskEdit.errors.tagsNotFound'),
              description: err.message,
              variant: 'error',
            })
          })
      })
      .catch((err) => {
        toast({
          title: err.title,
          description: err.description,
          variant: 'error',
        })
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editingPostId])

  return (
    <DialogContent className="w-11/12 h-[80vh] bg-transparent rounded-lg lg:w-2/3 noCloseButton overflow-y-auto no-scrollbar">
      {post !== undefined ? (
        <div className="flex flex-col lg:flex-row max-h-[80vh]">
          <Input
            type={'file'}
            multiple={false}
            ref={uploadPicInput}
            onChange={handleUploadPic}
            className={'hidden'}
          />
          <div
            className={cn(
              'flex items-center justify-center group w-full lg:w-2/5 min-h-[300px] h-full bg-cover bg-center rounded-t-lg lg:rounded-l-lg lg:rounded-t-none cursor-pointer transition-all duration-500',
              post.picture === undefined
                ? 'bg-gradient-to-br from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200'
                : 'hover:brightness-50'
            )}
            style={{
              ...(post.picture !== undefined && {
                backgroundImage: `url(${PostService.getPostPicture(
                  post._id,
                  pictureTimeStamp
                )})`,
              }),
            }}
            onClick={() => uploadPicInput.current?.click()}
          >
            <Image
              className={
                'h-24 w-24 stroke-white opacity-0 group-hover:opacity-100 transition-all duration-500'
              }
            />
          </div>
          <div className="w-full lg:w-3/5 lg:min-h-full px-4 bg-white lg:overflow-y-auto no-scrollbar">
            <div className="relative flex flex-col justify-center lg:min-h-[80vh] pt-4 pb-16">
              <label className={'mt-6'}>{t('components.postEdit.name')}</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} />

              <HtmlEditor
                defaultEditorState={EditorState.createWithContent(
                  stateFromHTML(description)
                )}
                onChange={setDescription}
                className={'mt-6'}
              />

              <label className={'mt-6'}>
                {t('components.postEdit.ingredients')}
              </label>
              <MultiSelect
                items={multiselectIngredients}
                onSelectChange={setMultiselectIngredients}
                value={newIngredient}
                onChange={(e) => setNewIngredient(e.target.value)}
              />

              <label className={'mt-6'}>{t('components.postEdit.tags')}</label>
              <MultiSelect
                items={multiselectTags}
                onSelectChange={setMultiselectTags}
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
              />

              <Button
                variant={'submit'}
                onClick={handleSubmit}
                className={'mt-6'}
              >
                {t('components.postEdit.submit')}
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <Skeleton className="h-full w-full" />
      )}
    </DialogContent>
  )
}
