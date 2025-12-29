import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

type UserCardSkeletonProps = {
   className?: string;
};

export function UserCardSkeleton({ className }: UserCardSkeletonProps) {
   return (
      <Card className={cn('flex h-full flex-col', className)}>
         <CardHeader className="shrink-0 space-y-2">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
         </CardHeader>

         <CardContent className="flex-1 space-y-3">
            <div className="flex items-start gap-2">
               <Skeleton className="h-4 w-4 shrink-0" />
               <Skeleton className="h-4 w-full" />
            </div>

            <div className="flex items-start gap-2">
               <Skeleton className="h-4 w-4 shrink-0" />
               <Skeleton className="h-4 w-2/3" />
            </div>

            <div className="flex items-start gap-2">
               <Skeleton className="h-4 w-4 shrink-0" />
               <Skeleton className="h-4 w-1/2" />
            </div>

            <div className="flex items-start gap-2">
               <Skeleton className="h-4 w-4 shrink-0" />
               <div className="flex-1 space-y-1">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
               </div>
            </div>

            <div className="flex items-start gap-2">
               <Skeleton className="h-4 w-4 shrink-0" />
               <div className="flex-1 space-y-1">
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-3 w-full" />
               </div>
            </div>
         </CardContent>
      </Card>
   );
}
