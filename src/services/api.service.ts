import ky from "ky"

const instance = ky.extend({
    prefixUrl: `${import.meta.env.VITE_API_URL}/`,
    headers: {
        'Content-type': 'application/json',
        accept: 'application/json',
    },
    timeout: 1000 * 10,
})

export const request = {
    post: async <T, R>(url: string, body?: T): Promise<R> => {
        return await instance.post(url, { json: body }).json()
    },
    get: async <R>(url: string): Promise<R> => {
        const res = await instance.get(url)
        return await res.json()
    },
}
