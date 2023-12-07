import { useSearchParams } from 'react-router-dom'

export const useEditingPostUrl = (): {
  editingPostId: string | undefined
  setEditingPostURL: (postId: string) => void
  removeEditingPostURL: () => void
} => {
  const [searchParams, setSearchParams] = useSearchParams()
  const editingPostId = searchParams.get('editingPostId') ?? undefined

  const setEditingPostURL = (postId: string) => {
    setSearchParams({ editingPostId: postId })
  }

  const removeEditingPostURL = () => {
    setSearchParams({})
  }

  return { editingPostId, setEditingPostURL, removeEditingPostURL }
}
