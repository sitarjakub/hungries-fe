import { FC } from 'react'
import { Navbar } from '@/components/navbar/Navbar.tsx'

export const PageLayout = (Children: FC) => {
    return (
        <div className="w-100 flex min-h-screen">
            <div className="fixed top-0 left-0 overflow-hidden w-2/5 h-screen picnic-img bg-cover"></div>
            <div className="ml-auto w-3/5 min-h-screen">
                <Navbar />
                <Children />
            </div>
        </div>
    )
}
