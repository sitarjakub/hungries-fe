import { SubmitHandler, useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useToast } from '@/components/ui/use-toast'
import { ChangeEvent, KeyboardEvent, useEffect, useRef, useState } from 'react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button/button'
import { Camera } from 'lucide-react'
import {
  MultiSelect,
  MultiSelectItem,
} from '@/components/ui/multiselect/multiselect'
import { useTranslation } from 'react-i18next'
import { PostService } from '@/services/posts/post.service'
import { IngredientsService } from '@/services/ingredients/ingredients.service'
import { HtmlEditor } from '@/components/ui/editor/html-editor.tsx'
import { TagsService } from '@/services/tags/tags.service.ts'

interface PostData {
  name: string
  ingredient: string
}

export const CreatePost = () => {
  const { register, handleSubmit } = useForm<PostData>()

  const [newIngredient, setNewIngredient] = useState<string>('')
  const [multiselectIngredients, setMultiselectIngredients] = useState<
    MultiSelectItem[]
  >([])

  const [newTag, setNewTag] = useState<string>('')
  const [multiselectTags, setMultiselectTags] = useState<MultiSelectItem[]>([])

  const [description, setDescription] = useState<string>('')

  const [uploadedPic, setUploadedPic] = useState<File>()
  const picUploadRef = useRef<HTMLInputElement>(null)

  const navigate = useNavigate()
  const { toast } = useToast()
  const { t } = useTranslation()
  const [loading, setLoading] = useState<boolean>(false)

  const onSubmit: SubmitHandler<PostData> = async (data) => {
    setLoading(true)
    PostService.createPost({
      name: data.name,
      description,
      ingredients: multiselectIngredients
        .filter((i) => i.selected)
        .map((i) => i.value),
      tags: multiselectTags.filter((i) => i.selected).map((i) => i.value),
    })
      .then((res) => {
        if (uploadedPic) {
          setLoading(true)
          PostService.uploadPostPicture(res._id, uploadedPic)
            .then(() => {
              toast({
                title: t('pages.createPost.messages.postCreated'),
                variant: 'success',
              })
            })
            .catch((err) => {
              toast({
                description:
                  err.message ??
                  t('pages.createPost.messages.imageUploadError'),
                variant: 'warning',
              })
            })
            .finally(() => setLoading(false))
        } else {
          toast({
            title: t('pages.createPost.messages.postCreated'),
            variant: 'success',
          })
        }
        navigate('/')
      })
      .catch((err) => {
        toast({
          title: err.message ?? t('common.errors.server'),
          variant: 'error',
        })
      })
      .finally(() => {
        setLoading(false)
      })
  }

  const handlePicChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length === 1) {
      setUploadedPic(e.target.files[0])
    }
  }

  const handleIngredientKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()

      if (newIngredient === '') return

      const ingredientExists = multiselectIngredients.some(
        (i) => i.value === newIngredient.toLowerCase()
      )
      if (ingredientExists) {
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
          setNewIngredient('')
        })
        .catch((err) => {
          toast({
            variant: 'error',
            title: err.message ?? t('common.errors.server'),
          })
        })
    }
  }

  const handleTagKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()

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
          setNewTag('')
        })
        .catch((err) => {
          toast({
            variant: 'error',
            title: err.message ?? t('common.errors.server'),
          })
        })
    }
  }

  useEffect(() => {
    IngredientsService.getIngredients(newIngredient ?? undefined, 5)
      .then((res) => {
        const newMultiselectItems = multiselectIngredients.filter(
          (i) => i.selected
        )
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

    TagsService.getTags(newTag ?? undefined, 5)
      .then((res) => {
        const newMultiselectItems = multiselectTags.filter((i) => i.selected)
        res.forEach((tag) => {
          if (!newMultiselectItems.some((i) => i.value === tag.name)) {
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

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [newIngredient, newTag, t, toast])

  return (
    <div className="flex flex-col h-full justify-center px-8 sm:w-2/3 sm:px-0 mx-auto">
      <h1 className="font-serif text-center text-4xl mb-10">
        {t('pages.createPost.createPost')}
      </h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <span
          onClick={() => picUploadRef.current?.click()}
          className="mb-8 mx-auto flex items-center justify-center h-32 w-32 rounded-md bg-gray-100 cursor-pointer bg-center bg-cover"
          style={{
            backgroundImage:
              uploadedPic !== undefined
                ? `url(${URL.createObjectURL(uploadedPic)})`
                : 'none',
          }}
        >
          {uploadedPic === undefined && (
            <Camera className="stroke-gray-300" size={'4rem'} />
          )}
        </span>
        <Input
          id="uploadPicInput"
          ref={picUploadRef}
          onChange={(e) => {
            handlePicChange(e)
          }}
          type="file"
          multiple={false}
          className="hidden"
        />

        <Label>{t('pages.createPost.name')}</Label>
        <Input
          {...register('name')}
          placeholder={`${t('pages.createPost.name')}...`}
          className="mb-4"
        />

        <Label>{t('pages.createPost.description')}</Label>
        <HtmlEditor
          onChange={setDescription}
          placeholder={`${t('pages.createPost.description')}...`}
        />

        <Label>{t('pages.createPost.ingredients')}</Label>
        <MultiSelect
          items={multiselectIngredients}
          onSelectChange={(items) => setMultiselectIngredients(items)}
          value={newIngredient}
          onChange={(e) => setNewIngredient(e.target.value)}
          onKeyDown={handleIngredientKeyDown}
        />

        <Label>{t('pages.createPost.tags')}</Label>
        <MultiSelect
          items={multiselectTags}
          onSelectChange={(items) => setMultiselectTags(items)}
          value={newTag}
          onChange={(e) => setNewTag(e.target.value)}
          onKeyDown={handleTagKeyDown}
        />

        <Button
          type="submit"
          className="w-full mt-6"
          disabled={loading}
          variant={'submit'}
        >
          {t('pages.createPost.createPost')}
        </Button>
      </form>
    </div>
  )
}
