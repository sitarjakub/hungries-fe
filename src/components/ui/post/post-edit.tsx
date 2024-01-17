import { IPost, IPostData } from '@/services/posts/posts.interface.ts'
import { PostService } from '@/services/posts/post.service.ts'
import { DialogContent } from '@/components/ui/dialog.tsx'
import { ChangeEvent, useEffect, useRef, useState } from 'react'
import {
  MultiSelect,
  MultiSelectItem,
} from '@/components/ui/multiselect/multiselect.tsx'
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
import { IngredientsService } from '@/services/ingredients/ingredients.service.ts'
import { TagsService } from '@/services/tags/tags.service.ts'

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

  const createNewIngredient = (newIngredient: string) => {
    if (
      multiselectIngredients.some(
        (i) => i.value === newIngredient.toLowerCase()
      )
    ) {
      const newMultiselectItems = multiselectIngredients.map((i) =>
        i.value === newIngredient.toLowerCase()
          ? {
              ...i,
              selected: true,
            }
          : i
      )
      setMultiselectIngredients(newMultiselectItems)
      return
    }

    IngredientsService.postIngredient({
      value: newIngredient,
    })
      .then((res) => {
        setMultiselectIngredients((prev) => [
          ...prev,
          {
            value: res.value,
            label: res.value.charAt(0).toUpperCase() + res.value.slice(1),
            selected: true,
          },
        ])
      })
      .catch((err) => {
        toast({
          variant: 'error',
          title: err.message ?? t('common.errors.server'),
        })
      })
  }

  const createNewTag = (newTag: string) => {
    TagsService.createTag({
      name: newTag,
    })
      .then((res) => {
        setMultiselectTags((prev) => [
          ...prev,
          {
            value: res._id,
            label: `#${res.name}`,
            selected: true,
            color: res.color,
          },
        ])
      })
      .catch((err) => {
        toast({
          variant: 'error',
          title: err.message ?? t('common.errors.server'),
        })
      })
  }

  const fetchIngredients = (
    searchIngredient?: string,
    currentIngredients?: MultiSelectItem[]
  ) => {
    const newIngredients = currentIngredients ?? multiselectIngredients

    IngredientsService.getIngredients(
      searchIngredient,
      5,
      newIngredients.filter((i) => i.selected).map((i) => i.value)
    )
      .then((res) => {
        const newMultiselectItems = newIngredients.filter((i) => i.selected)
        res.forEach((ingredient) => {
          if (!newMultiselectItems.some((i) => i.value === ingredient.value)) {
            newMultiselectItems.push({
              value: ingredient.value,
              label:
                ingredient.value.charAt(0).toUpperCase() +
                ingredient.value.slice(1),
              selected: false,
            })
          }
        })
        setMultiselectIngredients(newMultiselectItems)
      })
      .catch((err) => {
        toast({
          variant: 'error',
          title: err.message ?? t('common.errors.server'),
        })
      })
  }

  const fetchTags = (searchIngredient?: string) => {
    TagsService.getTags(searchIngredient, 5)
      .then((res) => {
        const newMultiselectItems = multiselectTags.filter((i) => i.selected)
        res.forEach((tag) => {
          if (!newMultiselectItems.some((i) => i.value === tag._id)) {
            newMultiselectItems.push({
              value: tag._id,
              label: `#${tag.name}`,
              selected: false,
              color: tag.color,
            })
          }
        })
        setMultiselectTags(newMultiselectItems)
      })
      .catch((err) => {
        toast({
          variant: 'error',
          title: err.title ?? t('common.errors.server'),
          description: err.message ?? t('common.errors.server'),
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
          res.ingredients.map((i) => ({ value: i, label: i, selected: true }))
        )

        setValue('name', res.name)
        setValue('description', res.description)

        PostService.getPostsTags(res._id)
          .then((resTags) => {
            setMultiselectTags(
              resTags.map((i) => ({
                value: i._id,
                label: i.name,
                selected: true,
                color: i.color,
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

    fetchIngredients()
    fetchTags()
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

            <MultiSelect
              items={multiselectIngredients}
              onSelectChange={setMultiselectIngredients}
              onSearchChange={fetchIngredients}
              onAddItem={createNewIngredient}
              label={t('components.postEdit.ingredients')}
            />

            <MultiSelect
              items={multiselectTags}
              onSelectChange={setMultiselectTags}
              onSearchChange={fetchTags}
              onAddItem={createNewTag}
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
