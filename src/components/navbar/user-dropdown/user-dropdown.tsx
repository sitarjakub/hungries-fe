import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu.tsx'
import { ProfilePicture } from '@/components/ui/profile-picture.tsx'
import { useAppSelector } from '@/redux/store.ts'
import { UserDropdownItems } from '@/components/navbar/user-dropdown/user-dropdown-items.ts'

export const UserDropdown = () => {
  const currentUser = useAppSelector((state) => state.user)
  const dropdownItems = UserDropdownItems()

  return currentUser._id === undefined ? null : (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <ProfilePicture userId={currentUser._id} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[160px]">
        {dropdownItems.map((item, index) => (
          <DropdownMenuItem onClick={item.action} key={index}>
            {item.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
