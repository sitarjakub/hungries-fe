import '@/styles/globals.css'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { publicRoutes } from "@/router/public-routes"
import { AuthHOC } from "@/router/components/AuthHOC"
import { Toaster } from "@/components/ui/toaster"

export const Router = () => {
    return(
        <BrowserRouter>
            <Routes>
                {publicRoutes.map(route => {
                    const ReturnComponent = AuthHOC(route.element)
                    return(
                        <Route key={route.path} path={route.path} element={ReturnComponent}></Route>
                    )
                })}
            </Routes>
            <Toaster />
        </BrowserRouter>
    )
}