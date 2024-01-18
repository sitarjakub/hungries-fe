import { FC } from 'react'
import { Navbar } from '@/components/navbar/navbar.tsx'

export const PageLayout = (Children: FC) => {
  return (
    <div className="w-full flex min-h-screen">
      <div className="hidden lg:block fixed top-0 left-0 overflow-hidden w-2/5 h-screen picnic-img bg-cover"></div>
      <div className="ml-auto w-full lg:w-3/5 min-h-screen pt-14">
        <Navbar />
        <Children />
      </div>
    </div>
  )
}
