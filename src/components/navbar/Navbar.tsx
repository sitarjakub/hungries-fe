import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { useAppSelector } from "@/redux/store"
import { auth } from "@/services/firebase"
import { useNavigate } from "react-router-dom"
import { useToast } from "@/components/ui/use-toast"
import { NavbarLink } from "@/components/navbar/NavbarLink"

export const Navbar = () => {
    const userId = useAppSelector(state => state.user.id)
    const navigate = useNavigate()
    
    const { toast } = useToast()

    const handleLogout = () => {                
        auth.signOut()
            .then(() => {
                navigate('/login')
                toast({title: "Signed out"})
            })
            .catch((err) => {
                toast({title: err.message ?? "Server error"})
            })
    }

    return(
        <div className="fixed top-0 right-5 flex gap-10 justify-end p-2 bg-white">
            <NavbarLink path="/" title="Home" />
            <NavbarLink path="/explore" title="Explore" />
            {userId !== undefined ? (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Avatar className="h-8 w-8 cursor-pointer">
                            <AvatarImage src="/src/assets/avatar.svg" alt="Profile picture" />
                        </Avatar>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-[160px]">
                        <DropdownMenuItem onClick={() => navigate('/profile')}>Profile</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => navigate('/create-post')}>Create post</DropdownMenuItem>
                        <DropdownMenuItem>Settings</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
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