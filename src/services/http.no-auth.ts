import ky from 'ky'
import { HTTPError } from '@/services/http.error.ts'

const APIURL = import.meta.env.VITE_API_URL

const instance = ky.extend({
  prefixUrl: APIURL,
  headers: {
    'Content-type': 'application/json',
    accept: 'application/json',
  },
  timeout: 1000 * 60,
  hooks: {
    afterResponse: [
      async (_, _options, response) => {
        if (!response.ok) {
          const errorResponse = await response.json()
          const message =
            errorResponse.message === undefined
              ? 'Something went wrong'
              : Array.isArray(errorResponse.message)
              ? errorResponse.message[0]
              : errorResponse.message
          const error = errorResponse.error ?? 'Error'
          const statusCode = errorResponse.statusCode || 500

          console.log(message)

          throw new HTTPError(message, error, statusCode)
        }
        return response
      },
    ],
  },
})

export const requests = {
  post: async <T, R>(url: string, body?: T): Promise<R> => {
    return instance.post(url, { json: body }).json()
  },
  get: async <R>(url: string): Promise<R> => {
    return instance.get(url).json()
  },
}
