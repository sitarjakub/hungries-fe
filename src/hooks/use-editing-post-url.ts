import { useSearchParams } from 'react-router-dom'

export const useEditingPostUrl = (): {
  editingPostId: string | undefined
  setEditingPostURL: (postId: string) => void
  removeEditingPostURL: () => void
} => {
  const [searchParams, setSearchParams] = useSearchParams()
  const editingPostId = searchParams.get('edit') ?? undefined

  const setEditingPostURL = (postId: string) => {
    setSearchParams({ edit: postId })
  }

  const removeEditingPostURL = () => {
    setSearchParams({})
  }

  return { editingPostId, setEditingPostURL, removeEditingPostURL }
}
