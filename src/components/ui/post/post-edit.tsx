import { IPost } from '@/services/posts/posts.interface.ts'
import { PostService } from '@/services/posts/post.service.ts'
import { Skeleton } from '@/components/ui/skeleton.tsx'
import { DialogContent } from '@/components/ui/dialog.tsx'
import { cn } from '@/lib/utils.ts'
import { Image } from 'lucide-react'
import { useEffect, useState } from 'react'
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

export const PostEdit = ({
  post,
  fetchPosts,
  onClose,
}: {
  post: IPost
  fetchPosts: () => void
  onClose: () => void
}) => {
  const { t } = useTranslation()

  const [name, setName] = useState<string>(post.name)
  const [description, setDescription] = useState<string>(post.description ?? '')

  const [newIngredient, setNewIngredient] = useState<string>('')
  const [multiselectIngredients, setMultiselectIngredients] = useState<
    MultiSelectItem[]
  >(post.ingredients.map((i) => ({ value: i, label: i, selected: true })))

  const [newTag, setNewTag] = useState<string>('')
  const [multiselectTags, setMultiselectTags] = useState<MultiSelectItem[]>([])

  const handleSubmit = () => {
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
    onClose()
  }

  useEffect(() => {
    PostService.getPostsTags(post._id)
      .then((res) => {
        setMultiselectTags(
          res.map((i) => ({ value: i._id, label: i.name, selected: true }))
        )
      })
      .catch((err) => {
        toast({
          title: t('components.taskEdit.errors.tagsNotFound'),
          description: err.message,
          variant: 'error',
        })
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [post._id])

  return (
    <DialogContent className="w-11/12 h-[80vh] bg-transparent rounded-lg lg:w-2/3 noCloseButton overflow-y-auto no-scrollbar">
      {post !== undefined ? (
        <div className="flex flex-col lg:flex-row max-h-[80vh]">
          <div
            className={cn(
              'flex items-center justify-center group w-full lg:w-2/5 min-h-[200px] h-full bg-cover bg-center rounded-t-lg lg:rounded-l-lg cursor-pointer',
              post.picture === undefined &&
                'bg-gradient-to-br from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 transition-all duration-500'
            )}
            style={{
              ...(post.picture !== undefined && {
                backgroundImage: `url(${PostService.getPostPicture(post._id)})`,
              }),
            }}
          >
            <Image
              className={
                'h-24 w-24 stroke-gray-400 opacity-50 group-hover:opacity-100 transition-all duration-500'
              }
            />
          </div>
          <div className="w-full lg:w-3/5 lg:min-h-full px-4 bg-white lg:overflow-y-auto no-scrollbar">
            <div className="relative flex flex-col justify-center lg:min-h-[80vh] pt-4 pb-16">
              <Input value={name} onChange={(e) => setName(e.target.value)} />

              <HtmlEditor
                defaultEditorState={EditorState.createWithContent(
                  stateFromHTML(description)
                )}
                onChange={setDescription}
              />

              <MultiSelect
                items={multiselectIngredients}
                onSelectChange={setMultiselectIngredients}
                value={newIngredient}
                onChange={(e) => setNewIngredient(e.target.value)}
              />

              <MultiSelect
                items={multiselectTags}
                onSelectChange={setMultiselectTags}
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
              />

              <Button variant={'submit'} onClick={handleSubmit}>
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
