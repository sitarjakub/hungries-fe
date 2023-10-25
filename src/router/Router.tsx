import '@/styles/globals.css'
import { Route, Routes } from 'react-router-dom'
import { publicRoutes } from '@/router/routes/public-routes'
import { Toaster } from '@/components/ui/toaster'
import { authRoutes } from '@/router/routes/auth-routes'
import { UserService } from '@/services/users/users.service'
import { Provider } from 'react-redux'
import { store } from '@/redux/store'
import { CookieService } from '@/services/cookies/cookies.service.ts'
import { ProtectedRoute } from '@/router/components/ProtectedRoute.tsx'
import { PageLayout } from '@/router/components/PageLayout.tsx'
import { AuthProvider } from '@/router/components/AuthProvider.tsx'

export const Router = () => {
    setInterval(
        () => {
            UserService.refreshTokens().catch(
                () => CookieService.removeAllCookies
            )
        },
        1000 * 60 * 8 // 8 minutes
    )

    return (
        <Provider store={store}>
            <AuthProvider>
                <Routes>
                    {publicRoutes.map((route) => {
                        return (
                            <Route
                                key={route.path}
                                path={route.path}
                                element={PageLayout(route.element)}
                            />
                        )
                    })}

                    {authRoutes.map((route) => {
                        return (
                            <Route
                                key={route.path}
                                path={route.path}
                                element={
                                    <ProtectedRoute element={route.element} />
                                }
                            />
                        )
                    })}
                </Routes>
                <Toaster />
            </AuthProvider>
        </Provider>
    )
}
