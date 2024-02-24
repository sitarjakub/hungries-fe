import { IPost, IPostData } from '@/services/posts/posts.interface.ts'
import { PostService } from '@/services/posts/post.service.ts'
import { DialogContent } from '@/components/ui/dialog.tsx'
import { ChangeEvent, useEffect, useRef, useState } from 'react'
import { toast } from '@/components/ui/use-toast.ts'
import { useTranslation } from 'react-i18next'
import { useEditingPostUrl } from '@/hooks/use-editing-post-url.ts'
import { useForm } from 'react-hook-form'
import { Input } from '@/components/ui/input.tsx'
import { HtmlEditor } from '@/components/ui/editor/html-editor.tsx'
import { Button } from '@/components/ui/button/button.tsx'
import { EditorState } from 'draft-js'
import { stateFromHTML } from 'draft-js-import-html'
import { useOpenedPostUrl } from '@/hooks/use-opened-post-url.ts'
import { IngredientMultiselect } from '@/components/ui/multiselect/ingredient-multiselect.tsx'
import { TagMultiselect } from '@/components/ui/multiselect/tag-multiselect.tsx'
import { MultiSelectItem } from '@/components/ui/multiselect/multiselect.interface.ts'

interface IFormData extends Omit<IPostData, 'ingredients' | 'tags'> {}

export const PostEdit = ({ fetchPosts }: { fetchPosts: () => void }) => {
  const { t } = useTranslation()
  const { register, handleSubmit, setValue } = useForm<IFormData>()

  const { editingPostId, removeEditingPostURL } = useEditingPostUrl()
  const { setOpenedPostURL } = useOpenedPostUrl()
  const [post, setPost] = useState<IPost>()

  const [multiselectIngredients, setMultiselectIngredients] = useState<
    MultiSelectItem[]
  >([])
  const [multiselectTags, setMultiselectTags] = useState<MultiSelectItem[]>([])

  const pictureUploadInput = useRef<HTMLInputElement>(null)
  const [pictureTimestamp, setPictureTimestamp] = useState<number>(Date.now())

  const onSubmit = (data: IFormData) => {
    if (editingPostId === undefined) return
    PostService.updatePost(editingPostId, {
      ...data,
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
        fetchPosts()

        removeEditingPostURL()
        setOpenedPostURL(editingPostId)
      })
      .catch((err) => {
        toast({
          title: err.title,
          description: err.description,
          variant: 'error',
        })
      })
  }

  const handlePictureUpload = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length !== 1) return
    if (editingPostId === undefined) return

    PostService.uploadPostPicture(editingPostId, e.target.files[0])
      .then(() => {
        setPictureTimestamp(Date.now())
      })
      .catch((err) => {
        toast({
          title: err.title,
          description: err.description,
          variant: 'error',
        })
      })
  }

  useEffect(() => {
    setPost(undefined)
    if (editingPostId === undefined) return

    PostService.getSinglePost(editingPostId)
      .then((res) => {
        setPost(res)
        setMultiselectIngredients(
          res.ingredients.map((i) => ({
            value: i,
            label: i.charAt(0).toUpperCase() + i.slice(1),
            selected: true,
          }))
        )
        setValue('name', res.name)
        setValue('description', res.description)

        PostService.getPostsTags(res._id)
          .then((tagRes) => {
            setMultiselectTags(
              tagRes.map((i) => ({
                value: i._id,
                label: i.name,
                color: i.color,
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
    <DialogContent className="max-w-5xl h-[80vh] bg-white rounded-lg w-10/12 noCloseButton block overflow-y-auto no-scrollbar">
      {post === undefined ? (
        <p>Loading...</p>
      ) : (
        <>
          <div
            className="bg-cover bg-center rounded-t-lg h-64 hover:brightness-75 transition-all cursor-pointer"
            style={{
              backgroundImage:
                post.picture === undefined
                  ? 'bg-gray-400'
                  : `url(${PostService.getPostPicture(
                      post._id,
                      pictureTimestamp
                    )})`,
            }}
            onClick={() => pictureUploadInput.current?.click()}
          ></div>
          <Input
            ref={pictureUploadInput}
            type={'file'}
            containerClassName={'hidden'}
            multiple={false}
            onChange={handlePictureUpload}
          />

          <form
            onSubmit={handleSubmit(onSubmit)}
            className={'flex flex-col gap-4 px-4 sm:px-8 py-10'}
          >
            <Input
              {...register('name')}
              label={t('components.postEdit.name')}
            />

            <HtmlEditor
              defaultEditorState={
                post.description === undefined
                  ? undefined
                  : EditorState.createWithContent(
                      stateFromHTML(post.description)
                    )
              }
              onChange={(newValue) => setValue('description', newValue)}
            />

            <IngredientMultiselect
              defaultValue={multiselectIngredients}
              onChange={setMultiselectIngredients}
              canAdd={true}
              label={t('components.postEdit.ingredients')}
            />

            <TagMultiselect
              defaultValue={multiselectTags}
              onChange={setMultiselectTags}
              canAdd={true}
              label={t('components.postEdit.tags')}
            />

            <Button variant={'submit'} size="md" className={'mt-4'}>
              {t('components.postEdit.submit')}
            </Button>
          </form>
        </>
      )}
    </DialogContent>
  )
}
