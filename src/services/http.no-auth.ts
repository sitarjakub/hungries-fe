import ky from 'ky'

const APIURL = import.meta.env.VITE_API_URL

const instance = ky.extend({
    prefixUrl: APIURL,
    headers: {
        'Content-type': 'application/json',
        accept: 'application/json',
    },
    timeout: 1000 * 60,
})

export const requests = {
    post: async <T, R>(url: string, body?: T): Promise<R> => {
        return instance.post(url, { json: body }).json()
    },
    get: async <R>(url: string): Promise<R> => {
        return instance.get(url).json()
    },
}
