import {
   Card,
   CardContent,
   CardFooter,
   CardHeader,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

type PostCardSkeletonProps = {
   className?: string;
};

export function PostCardSkeleton({ className }: PostCardSkeletonProps) {
   return (
      <Card className={cn('flex h-full flex-col', className)}>
         <CardHeader className="flex-shrink-0">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="mt-2 h-6 w-3/4" />
         </CardHeader>

         <CardContent className="flex-1 space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
         </CardContent>

         <CardFooter className="flex-shrink-0 border-t pt-4">
            <div className="flex w-full items-center justify-between gap-4">
               <Skeleton className="h-3 w-20" />
               <Skeleton className="h-3 w-20" />
            </div>
         </CardFooter>
      </Card>
   );
}
