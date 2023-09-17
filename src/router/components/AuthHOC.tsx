import { ComponentType } from "react"
import { Navbar } from "@/components/navbar/Navbar"
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/services/firebase";
import { useAppDispatch } from "@/redux/store";
import { removeCurrentUser, setCurrentUser } from "@/redux/user/userSlice";

export const AuthHOC = (Component: ComponentType) => {
    const dispatch = useAppDispatch()

    onAuthStateChanged(auth, (user) => {
        if (user) {
          dispatch(setCurrentUser({ id: user.uid }))
        } else {
            dispatch(removeCurrentUser())
        }
    })

    return (
        <div className="w-100 flex min-h-screen">
            <div className="w-2/5 picnic-img bg-cover"></div>
            <div className="w-3/5 min-h-screen">
                <Navbar />
                <Component />
            </div>
        </div>
    )
}