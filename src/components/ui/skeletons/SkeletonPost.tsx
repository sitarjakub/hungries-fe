import { Skeleton } from '@/components/ui/skeleton'

export const SkeletonPost = () => {
    return (
        <div className="flex w-full h-[150px] gap-3">
            <Skeleton className="w-2/5 h-full" />
            <div className="w-3/5">
                <Skeleton className="w-full h-8" />
                <Skeleton className="w-2/3 h-4 mt-3" />
            </div>
        </div>
    )
}
