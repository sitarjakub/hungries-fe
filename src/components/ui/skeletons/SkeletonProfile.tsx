import { Skeleton } from '@/components/ui/skeleton'

export const SkeletonProfile = () => {
    return (
        <div className="flex gap-3">
            <Skeleton className="h-16 w-16 rounded-full" />
            <div className="w-[300px]">
                <Skeleton className="h-6 w-full mb-3" />
                <Skeleton className="h-10 w-2/3" />
            </div>
        </div>
    )
}
