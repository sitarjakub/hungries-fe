import { useSearchParams } from 'react-router-dom'

export const useOpenedPostUrl = (): {
  openedPostId: string | undefined
  setOpenedPostURL: (postId: string) => void
  removeOpenedPostURL: () => void
} => {
  const [searchParams, setSearchParams] = useSearchParams()
  const openedPostId = searchParams.get('post') ?? undefined

  const setOpenedPostURL = (postId: string) => {
    setSearchParams({ post: postId })
  }

  const removeOpenedPostURL = () => {
    setSearchParams({})
  }

  return { openedPostId, setOpenedPostURL, removeOpenedPostURL }
}
