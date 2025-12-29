import { Container } from '@/components/shared/container';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export function PostDetailsSkeleton() {
   return (
      <Container className="py-8">
         <div className="space-y-6">
            <Skeleton className="h-10 w-32" />

            <Card>
               <CardHeader>
                  <Skeleton className="h-9 w-full" />
                  <Skeleton className="mt-4 h-9 w-3/4" />
                  <div className="mt-4 flex gap-4">
                     <Skeleton className="h-5 w-24" />
                     <Skeleton className="h-5 w-24" />
                  </div>
               </CardHeader>

               <CardContent>
                  <div className="space-y-3">
                     <Skeleton className="h-4 w-full" />
                     <Skeleton className="h-4 w-full" />
                     <Skeleton className="h-4 w-full" />
                     <Skeleton className="h-4 w-5/6" />
                     <Skeleton className="h-4 w-full" />
                     <Skeleton className="h-4 w-full" />
                     <Skeleton className="h-4 w-4/5" />
                  </div>
               </CardContent>
            </Card>
         </div>
      </Container>
   );
}
