import { useSearchParams } from 'react-router-dom'

export const useOpenedPostUrl = (): {
  openedPostId: string | undefined
  setOpenedPostURL: (postId: string) => void
  removeOpenedPostURL: () => void
} => {
  const [searchParams, setSearchParams] = useSearchParams()
  const openedPostId = searchParams.get('view') ?? undefined

  const setOpenedPostURL = (postId: string) => {
    setSearchParams({ view: postId })
  }

  const removeOpenedPostURL = () => {
    setSearchParams({})
  }

  return { openedPostId, setOpenedPostURL, removeOpenedPostURL }
}
