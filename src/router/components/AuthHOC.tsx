import { Navbar } from "@/components/navbar/Navbar"
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/services/firebase";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { removeCurrentUser, setCurrentUser } from "@/redux/user/userSlice";
import { ComponentType } from "react";
import { Navigate } from "react-router-dom";

export const AuthHOC = (Component: ComponentType, authenticate?: boolean) => {
    const dispatch = useAppDispatch()
    const userId = useAppSelector(state => state.user.id)

    onAuthStateChanged(auth, (user) => {
        if (user) {
          dispatch(setCurrentUser({ id: user.uid }))
        } else {
            dispatch(removeCurrentUser())
        }
    })

    return (authenticate === true && userId !== undefined) || authenticate !== true ? (
        <div className="w-100 flex min-h-screen">
            <div className="fixed top-0 left-0 overflow-hidden w-2/5 h-screen picnic-img bg-cover"></div>
            <div className="ml-auto w-3/5 min-h-screen">
                <Navbar />
                <Component />
            </div>
        </div>
    ) : (
        <Navigate to={'/login'} />
    )
}