import ky from 'ky'

const APIURL = import.meta.env.VITE_API_URL

export const instanceAuth = ky.extend({
    prefixUrl: APIURL,
    timeout: 1000 * 10,
    hooks: {
        beforeRequest: [
            // async (request) => {
            //     request.headers.set('accept', 'application/json')
            //     if (!(request.body instanceof FormData)) {
            //         if (request.headers.get('Content-type') === null) {
            //             request.headers.set('Content-type', 'application/json')
            //         }
            //     }
            //     try {
            //         let token = CookiesService.getAccessToken()
            //         const accessExpiration =
            //             CookiesService.getAccessExpiration()
            //         const currentTime = new Date().getTime()
            //         if (currentTime > accessExpiration) {
            //             await RefreshTokenService.updateToken()
            //             token = CookiesService.getAccessToken()
            //         }
            //         if (token !== undefined && token !== null) {
            //             request.headers.set('Authorization', `Bearer ${token}`)
            //         }
            //     } catch (err) {
            //         if (err instanceof Error) throw Error(err.message)
            //     }
            // },
        ],
        afterResponse: [
            async (request, _options, response) => {
                if (response.status === 401) {
                    // await RefreshTokenService.updateToken().catch(() => {
                    //     CookiesService.removeAllCookies()
                    // })
                    // return instanceAuth(request)
                } else if (!response.ok) {
                    const errorResponse = await response.json()
                    const message = errorResponse.msg
                    throw new Error(message)
                }
                return response
            },
        ],
    },
})

export const cdnInstance = ky.extend({
    timeout: 1000 * 10,
    // headers: { 'Access-Control-Allow-Origin': '*' },
    mode: 'no-cors',
})
export const requestsAuth = {
    post: async <T, R>(url: string, body?: T): Promise<R> => {
        return await instanceAuth.post(url, { json: body }).json()
    },
    get: async <R>(url: string): Promise<R> => {
        const res = await instanceAuth.get(url)
        return await res.json()
    },
    put: async <T, R>(url: string, body?: T): Promise<R> => {
        return await instanceAuth.put(url, { json: body }).json()
    },
    delete: async <R>(url: string): Promise<R> => {
        return await instanceAuth.delete(url).json()
    },
}
