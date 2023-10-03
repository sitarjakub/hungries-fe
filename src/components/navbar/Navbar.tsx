import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar } from '@/components/ui/avatar'
import { auth } from '@/services/firebase'
import { useNavigate } from 'react-router-dom'
import { useToast } from '@/components/ui/use-toast'
import { NavbarLink } from '@/components/navbar/NavbarLink'
import { useAppDispatch, useAppSelector } from '@/redux/store'
import { removeCurrentUser } from '@/redux/user/userSlice'

export const Navbar = () => {
    const currentUser = useAppSelector((state) => state.user)
    const dispatch = useAppDispatch()
    const navigate = useNavigate()
    const { toast } = useToast()

    const handleLogout = () => {
        auth.signOut()
            .then(() => {
                dispatch(removeCurrentUser())
                navigate('/login')
                toast({ title: 'Signed out' })
            })
            .catch((err) => {
                toast({ title: err.message ?? 'Server error' })
            })
    }

    return (
        <div className="fixed top-0 right-5 flex gap-10 justify-end p-2 bg-white">
            <NavbarLink path="/" title="Home" />
            <NavbarLink path="/explore" title="Explore" />
            {currentUser.id !== undefined ? (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Avatar
                            className="h-8 w-8 cursor-pointer"
                            style={{
                                backgroundImage: `url(${
                                    currentUser.profilePic !== undefined
                                        ? currentUser.profilePic
                                        : '/src/assets/avatar.svg'
                                })`,
                            }}
                        />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-[160px]">
                        <DropdownMenuItem onClick={() => navigate('/profile')}>
                            Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            onClick={() => navigate('/create-post')}
                        >
                            Create post
                        </DropdownMenuItem>
                        <DropdownMenuItem>Settings</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleLogout}>
                            Logout
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            ) : (
                <>
                    <NavbarLink path="/login" title="Login" />
                    <NavbarLink path="/register" title="Register" />
                </>
            )}
        </div>
    )
}
