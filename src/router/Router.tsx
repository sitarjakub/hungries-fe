import '@/styles/globals.css'
import { Route, Routes } from 'react-router-dom'
import { publicRoutes } from '@/router/routes/public-routes'
import { AuthHOC } from '@/router/components/AuthHOC'
import { Toaster } from '@/components/ui/toaster'
import { authRoutes } from '@/router/routes/auth-routes'
import { UserService } from '@/services/users/users.service'
import { Provider } from 'react-redux'
import { store } from '@/redux/store'

export const Router = () => {
    setInterval(
        () => {
            UserService.refreshTokens()
        },
        1000 * 60 * 8 // 8 minutes
    )

    return (
        <Provider store={store}>
            <Routes>
                {publicRoutes.map((route) => {
                    const ReturnComponent = AuthHOC(route.element)
                    return (
                        <Route
                            key={route.path}
                            path={route.path}
                            element={ReturnComponent}
                        />
                    )
                })}

                {authRoutes.map((route) => {
                    const ReturnComponent = AuthHOC(route.element, true)
                    return (
                        <Route
                            key={route.path}
                            path={route.path}
                            element={ReturnComponent}
                        />
                    )
                })}
            </Routes>
            <Toaster />
        </Provider>
    )
}
