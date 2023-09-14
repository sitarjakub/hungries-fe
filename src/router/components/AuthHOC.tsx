import { ComponentType } from "react"

export const AuthHOC = (Component: ComponentType) => {
    return (
        <Component />
    )
}