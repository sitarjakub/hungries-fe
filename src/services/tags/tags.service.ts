import { ITagData } from '@/services/tags/tags.interface.ts'
import { requestsAuth } from '../http.auth'

export const TagsService = {
  createTag: (data: ITagData) => {
    return requestsAuth.post('tags', data)
  },
}
