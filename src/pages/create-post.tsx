import { SubmitHandler, useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useToast } from '@/components/ui/use-toast'
import { ChangeEvent, useRef, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button/button'
import { Camera } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { PostService } from '@/services/posts/post.service'
import { HtmlEditor } from '@/components/ui/editor/html-editor.tsx'
import { IngredientMultiselect } from '@/components/ui/multiselect/ingredient-multiselect.tsx'
import { TagMultiselect } from '@/components/ui/multiselect/tag-multiselect.tsx'
import { MultiSelectItem } from '@/components/ui/multiselect/multiselect.interface.ts'

interface PostData {
  name: string
  ingredient: string
}

export const CreatePost = () => {
  const { register, handleSubmit } = useForm<PostData>()

  const [multiselectIngredients, setMultiselectIngredients] = useState<
    MultiSelectItem[]
  >([])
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

  return (
    <div className="flex flex-col h-full justify-center py-24 px-8 sm:w-2/3 sm:px-0 mx-auto">
      <h1 className="text-center text-4xl mb-10">
        {t('pages.createPost.createPost')}
      </h1>
      <form onSubmit={handleSubmit(onSubmit)} className={'flex flex-col gap-6'}>
        <span
          onClick={() => picUploadRef.current?.click()}
          className="mb-8 mx-auto flex items-center justify-center h-64 w-full rounded-md bg-gray-100 cursor-pointer bg-center bg-cover"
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
        <input
          id="uploadPicInput"
          ref={picUploadRef}
          onChange={(e) => {
            handlePicChange(e)
          }}
          type="file"
          multiple={false}
          className="hidden"
        />

        <Input {...register('name')} label={t('pages.createPost.name')} />

        <HtmlEditor
          onChange={setDescription}
          placeholder={`${t('pages.createPost.description')}...`}
        />

        <IngredientMultiselect
          onChange={setMultiselectIngredients}
          canAdd={true}
          label={t('pages.createPost.ingredients')}
        />

        <TagMultiselect
          onChange={setMultiselectTags}
          canAdd={true}
          label={t('pages.createPost.tags')}
        />

        <Button type="submit" disabled={loading} variant={'submit'} size="md">
          {t('pages.createPost.createPost')}
        </Button>
      </form>
    </div>
  )
}
