import { Container } from '@/components/shared/container';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export function UserDetailsSkeleton() {
   return (
      <Container className="py-8">
         <div className="space-y-6">
            <Skeleton className="h-10 w-32" />

            <Card>
               <CardHeader className="pb-6">
                  <div className="flex items-center gap-4">
                     <Skeleton className="h-16 w-16 shrink-0 rounded-full" />
                     <div className="flex-1 space-y-2">
                        <Skeleton className="h-9 w-3/4" />
                        <Skeleton className="h-6 w-1/3" />
                     </div>
                  </div>
               </CardHeader>

               <CardContent className="space-y-8">
                  <div className="space-y-4">
                     <Skeleton className="h-7 w-48" />
                     <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <div className="flex items-start gap-3">
                           <Skeleton className="mt-0.5 h-5 w-5 shrink-0" />
                           <div className="flex-1 space-y-1.5">
                              <Skeleton className="h-3 w-12" />
                              <Skeleton className="h-4 w-full" />
                           </div>
                        </div>
                        <div className="flex items-start gap-3">
                           <Skeleton className="mt-0.5 h-5 w-5 shrink-0" />
                           <div className="flex-1 space-y-1.5">
                              <Skeleton className="h-3 w-12" />
                              <Skeleton className="h-4 w-3/4" />
                           </div>
                        </div>
                        <div className="flex items-start gap-3">
                           <Skeleton className="mt-0.5 h-5 w-5 shrink-0" />
                           <div className="flex-1 space-y-1.5">
                              <Skeleton className="h-3 w-12" />
                              <Skeleton className="h-4 w-1/2" />
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="border-t" />

                  <div className="space-y-4">
                     <Skeleton className="h-7 w-32" />
                     <div className="flex items-start gap-3">
                        <Skeleton className="mt-0.5 h-5 w-5 shrink-0" />
                        <div className="flex-1 space-y-1.5">
                           <Skeleton className="h-4 w-3/4" />
                           <Skeleton className="h-4 w-1/2" />
                           <Skeleton className="h-4 w-2/3" />
                           <Skeleton className="h-3 w-full" />
                        </div>
                     </div>
                  </div>

                  <div className="border-t" />

                  <div className="space-y-4">
                     <Skeleton className="h-7 w-40" />
                     <div className="flex items-start gap-3">
                        <Skeleton className="mt-0.5 h-5 w-5 shrink-0" />
                        <div className="flex-1 space-y-2">
                           <Skeleton className="h-4 w-2/3" />
                           <Skeleton className="h-4 w-full" />
                           <Skeleton className="h-4 w-4/5" />
                        </div>
                     </div>
                  </div>
               </CardContent>
            </Card>
         </div>
      </Container>
   );
}
