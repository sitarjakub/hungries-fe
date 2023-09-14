import { BrowserRouter, Route, Routes } from "react-router-dom"
import { publicRoutes } from "./public-routes"
import { AuthHOC } from "./components/AuthHOC"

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
        </BrowserRouter>
    )
}