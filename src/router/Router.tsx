import '@/styles/globals.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { publicRoutes } from '@/router/routes/public-routes'
import { AuthHOC } from '@/router/components/AuthHOC'
import { Toaster } from '@/components/ui/toaster'
import { authRoutes } from '@/router/routes/auth-routes'

export const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                {publicRoutes.map((route) => {
                    const ReturnComponent = AuthHOC(route.element)
                    return (
                        <Route
                            key={route.path}
                            path={route.path}
                            element={ReturnComponent}
                        ></Route>
                    )
                })}

                {authRoutes.map((route) => {
                    const ReturnComponent = AuthHOC(route.element, true)
                    return (
                        <Route
                            key={route.path}
                            path={route.path}
                            element={ReturnComponent}
                        ></Route>
                    )
                })}
            </Routes>
            <Toaster />
        </BrowserRouter>
    )
}
