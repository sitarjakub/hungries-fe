import { ITag, ITagData } from '@/services/tags/tags.interface.ts'
import { requestsAuth } from '../http.auth'
import { requests } from '@/services/http.no-auth.ts'

export const TagsService = {
  createTag: (data: ITagData): Promise<ITag> => {
    return requestsAuth.post('tags', data)
  },
  getTags: (filter?: string, limit?: number): Promise<ITag[]> => {
    return requests.get(
      `tags?${filter === undefined ? '' : `filter=${filter}`}${
        limit === undefined ? '' : `&limit=${limit}`
      }`
    )
  },
}
